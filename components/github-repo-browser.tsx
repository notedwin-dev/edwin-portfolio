"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GitFork,
  Github,
  Star,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { GITHUB_PROFILE_URL } from "@/lib/case-studies";
import { cn } from "@/lib/utils";

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  updated_at: string;
  topics?: string[];
  archived: boolean;
}

interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  perPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

interface ApiResponse {
  repos: GitHubRepo[];
  pagination: PaginationInfo;
}

interface FetchErrorInfo {
  message: string;
  rateLimited?: boolean;
}

const UNEXPECTED_RESPONSE_MESSAGE =
  "GitHub returned an unexpected response. Please try again.";

const actionButtonClasses =
  "min-h-11 border-gray-600 bg-transparent text-white hover:bg-white hover:text-black focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

const profileLinkClasses =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md px-2 text-sm font-medium text-gray-200 underline decoration-gray-600 underline-offset-4 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

const cardLinkClasses =
  "inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900";

const languageColors: Record<string, string> = {
  JavaScript: "bg-yellow-500",
  TypeScript: "bg-blue-500",
  Python: "bg-green-500",
  Java: "bg-orange-500",
  "C++": "bg-blue-600",
  "C#": "bg-purple-500",
  Go: "bg-cyan-500",
  Rust: "bg-orange-600",
  PHP: "bg-indigo-500",
  Ruby: "bg-red-500",
  Vue: "bg-green-400",
  React: "bg-blue-400",
  HTML: "bg-orange-400",
  CSS: "bg-blue-300",
  Shell: "bg-gray-500",
};

function formatDate(dateString: string) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "recently";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getHomepageLink(homepage: string | null) {
  if (!homepage) return null;
  try {
    const url = new URL(homepage);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return {
      href: url.toString(),
      label: url.hostname.replace(/^www\./, ""),
    };
  } catch {
    return null;
  }
}

function isValidRepo(value: unknown): value is GitHubRepo {
  if (!value || typeof value !== "object") return false;
  const repo = value as Partial<GitHubRepo>;
  return (
    typeof repo.id === "number" &&
    typeof repo.name === "string" &&
    typeof repo.html_url === "string"
  );
}

function parseApiResponse(data: unknown): ApiResponse | null {
  if (!data || typeof data !== "object") return null;
  const candidate = data as Partial<ApiResponse>;
  if (!Array.isArray(candidate.repos)) return null;
  const rawPagination = candidate.pagination;
  if (!rawPagination || typeof rawPagination !== "object") return null;

  const currentPage = Number(rawPagination.currentPage);
  const totalPages = Number(rawPagination.totalPages);
  if (
    !Number.isInteger(currentPage) ||
    currentPage < 1 ||
    !Number.isInteger(totalPages) ||
    totalPages < 1
  ) {
    return null;
  }

  const repos = candidate.repos.filter(isValidRepo);
  if (candidate.repos.length > 0 && repos.length === 0) return null;

  return {
    repos,
    pagination: {
      currentPage,
      totalPages,
      perPage: Number(rawPagination.perPage) || 9,
      hasNextPage: Boolean(rawPagination.hasNextPage),
      hasPrevPage: Boolean(rawPagination.hasPrevPage),
    },
  };
}

export function GitHubRepoBrowser() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo>({
    currentPage: 1,
    totalPages: 1,
    perPage: 9,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [loading, setLoading] = useState(true);
  const [pageLoading, setPageLoading] = useState(false);
  const [error, setError] = useState<FetchErrorInfo | null>(null);
  const [requestedPage, setRequestedPage] = useState(1);

  const requestIdRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);
  const hasReposRef = useRef(false);

  const fetchRepos = useCallback(async (page: number) => {
    const requestId = ++requestIdRef.current;
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      setRequestedPage(page);
      setError(null);
      if (page === 1 && !hasReposRef.current) {
        setLoading(true);
      } else {
        setPageLoading(true);
      }

      const response = await fetch(
        `/api/github/repos?username=notedwin-dev&per_page=9&page=${page}`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        let apiError: string | undefined;
        try {
          const payload = await response.json();
          if (payload && typeof payload.error === "string") {
            apiError = payload.error;
          }
        } catch {
          // Ignore non-JSON error bodies.
        }

        let message: string;
        let rateLimited = false;
        if (response.status === 429) {
          rateLimited = true;
          const retryAfter = response.headers.get("Retry-After");
          const retrySeconds = retryAfter
            ? Number.parseInt(retryAfter, 10)
            : Number.NaN;
          const waitMessage =
            Number.isFinite(retrySeconds) && retrySeconds > 0
              ? retrySeconds <= 300
                ? `Please try again in about ${retrySeconds} seconds`
                : "Please try again in a few minutes"
              : "Please try again in a few minutes";
          message = `GitHub's request limit was reached. ${waitMessage}, or browse the repositories on GitHub.`;
        } else if (response.status === 404) {
          message =
            "The GitHub profile could not be found. Please browse the repositories on GitHub instead.";
        } else if (response.status >= 500) {
          message = apiError
            ? `${apiError} Please try again shortly.`
            : "GitHub is temporarily unavailable. Please try again shortly.";
        } else {
          message =
            apiError ||
            "Something went wrong while loading repositories. Please try again.";
        }
        throw Object.assign(new Error(message), { rateLimited });
      }

      let data: unknown;
      try {
        data = await response.json();
      } catch {
        throw new Error(UNEXPECTED_RESPONSE_MESSAGE);
      }
      if (requestId !== requestIdRef.current) return;

      const parsed = parseApiResponse(data);
      if (!parsed) {
        throw new Error(UNEXPECTED_RESPONSE_MESSAGE);
      }

      hasReposRef.current = parsed.repos.length > 0;
      setRepos(parsed.repos);
      setPagination(parsed.pagination);
    } catch (err) {
      if (controller.signal.aborted || requestId !== requestIdRef.current) {
        return;
      }
      const rateLimited =
        typeof err === "object" &&
        err !== null &&
        "rateLimited" in err &&
        Boolean((err as { rateLimited?: boolean }).rateLimited);
      const message =
        err instanceof TypeError
          ? "Could not reach GitHub. Check your connection and try again."
          : err instanceof Error
            ? err.message
            : "Could not load public repositories right now.";
      setError({ message, rateLimited });
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
        setPageLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchRepos(1);
    return () => {
      requestIdRef.current += 1;
      abortControllerRef.current?.abort();
    };
  }, [fetchRepos]);

  if (loading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-gray-800 bg-gray-900/50 p-8 text-center text-gray-400"
      >
        <div
          className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-gray-700 border-b-white"
          aria-hidden="true"
        />
        Loading public repositories from GitHub…
      </div>
    );
  }

  if (error && repos.length === 0) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-900/60 bg-red-950/30 p-6 text-center"
      >
        <p className="font-medium text-red-100">
          {error.rateLimited
            ? "GitHub's rate limit was reached."
            : "Could not load repositories from GitHub right now."}
        </p>
        <p className="mx-auto mt-1 max-w-xl text-sm text-red-200/80">
          {error.message}
        </p>
        <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fetchRepos(requestedPage)}
            className={actionButtonClasses}
          >
            Try again
          </Button>
          <a
            href={`${GITHUB_PROFILE_URL}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              actionButtonClasses
            )}
          >
            <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
            Browse repositories on GitHub
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div>
      {error && (
        <div
          role="alert"
          className="mb-5 flex flex-col gap-3 rounded-xl border border-red-900/60 bg-red-950/30 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <p className="text-sm font-medium text-red-100">
              {error.rateLimited
                ? "GitHub's rate limit was reached."
                : `Could not load page ${requestedPage} of repositories.`}
            </p>
            <p className="mt-0.5 text-sm text-red-200/80">{error.message}</p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fetchRepos(requestedPage)}
            className={cn(actionButtonClasses, "shrink-0 self-start sm:self-auto")}
          >
            Try again
          </Button>
        </div>
      )}

      {repos.length === 0 ? (
        <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6 text-center">
          <p className="text-sm text-gray-300">
            No public repositories to show here right now.
          </p>
          <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fetchRepos(1)}
              className={actionButtonClasses}
            >
              Refresh repositories
            </Button>
            <a
              href={`${GITHUB_PROFILE_URL}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className={profileLinkClasses}
            >
              <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
              View the GitHub profile
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </div>
        </div>
      ) : (
        <ul
          id="github-repo-list"
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          aria-busy={pageLoading}
        >
          {repos.map((repo) => {
            const topics = Array.isArray(repo.topics) ? repo.topics : [];
            const homepageLink = getHomepageLink(repo.homepage);
            return (
              <li key={repo.id} className="h-full">
                <article className="flex h-full flex-col rounded-xl border border-gray-800 bg-gray-900/50 p-5 transition-colors hover:bg-gray-900/70">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="min-w-0 break-words text-base font-semibold text-white">
                      {repo.name}
                    </h3>
                    <Github
                      className="h-4 w-4 shrink-0 text-gray-500"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-300">
                    {repo.description || "No description provided."}
                  </p>

                  <div className="mb-3 flex flex-wrap gap-2">
                    {repo.archived && (
                      <Badge
                        variant="outline"
                        className="border-amber-500/40 bg-amber-500/10 text-xs text-amber-200"
                      >
                        Archived
                      </Badge>
                    )}
                    {repo.language && (
                      <Badge
                        variant="secondary"
                        className="bg-gray-800 text-xs text-gray-200"
                      >
                        <span
                          className={`mr-1.5 h-2 w-2 rounded-full ${
                            languageColors[repo.language] ?? "bg-gray-400"
                          }`}
                          aria-hidden="true"
                        />
                        {repo.language}
                      </Badge>
                    )}
                    {topics.slice(0, 2).map((topic) => (
                      <Badge
                        key={topic}
                        variant="secondary"
                        className="bg-gray-800 text-xs text-gray-300"
                      >
                        {topic}
                      </Badge>
                    ))}
                  </div>

                  <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      Updated {formatDate(repo.updated_at)}
                    </span>
                    {repo.stargazers_count > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" aria-hidden="true" />
                        {repo.stargazers_count} stars
                      </span>
                    )}
                    {repo.forks_count > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" aria-hidden="true" />
                        {repo.forks_count} forks
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-gray-800 pt-3">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        cardLinkClasses,
                        "text-gray-200 underline decoration-gray-600 underline-offset-4 hover:text-white"
                      )}
                    >
                      <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                      View repository
                      <span className="sr-only">
                        {" "}
                        {repo.name} on GitHub (opens in new tab)
                      </span>
                    </a>
                    {homepageLink && (
                      <a
                        href={homepageLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          cardLinkClasses,
                          "max-w-full min-w-0 text-gray-400 underline decoration-gray-700 underline-offset-4 hover:text-white"
                        )}
                      >
                        <ExternalLink
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="break-all">{homepageLink.label}</span>
                        <span className="sr-only">
                          {" "}
                          project link for {repo.name} (opens in new tab)
                        </span>
                      </a>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}

      {pagination.totalPages > 1 && (
        <nav
          aria-label="Public repository pagination"
          aria-busy={pageLoading}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <p aria-live="polite" className="text-sm text-gray-400">
            Page {pagination.currentPage} of {pagination.totalPages}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!pagination.hasPrevPage}
              aria-disabled={!pagination.hasPrevPage || pageLoading}
              onClick={() => {
                if (pageLoading) return;
                fetchRepos(pagination.currentPage - 1);
              }}
              aria-controls="github-repo-list"
              className={cn(
                actionButtonClasses,
                "disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:bg-transparent aria-disabled:hover:text-white"
              )}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Previous page
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!pagination.hasNextPage}
              aria-disabled={!pagination.hasNextPage || pageLoading}
              onClick={() => {
                if (pageLoading) return;
                fetchRepos(pagination.currentPage + 1);
              }}
              aria-controls="github-repo-list"
              className={cn(
                actionButtonClasses,
                "disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:bg-transparent aria-disabled:hover:text-white"
              )}
            >
              Next page
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          {pageLoading && (
            <p role="status" aria-live="polite" className="text-sm text-gray-400">
              Loading page…
            </p>
          )}
        </nav>
      )}
    </div>
  );
}
