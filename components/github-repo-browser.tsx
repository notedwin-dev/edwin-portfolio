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
import { Button } from "@/components/ui/button";
import { GITHUB_PROFILE_URL } from "@/lib/case-studies";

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

  const fetchRepos = useCallback(async (page: number) => {
    const requestId = ++requestIdRef.current;
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      setRequestedPage(page);
      setError(null);
      if (page === 1) {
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
          message = retryAfter
            ? `GitHub's request limit was reached. Please try again in about ${retryAfter} seconds, or browse the repositories on GitHub.`
            : "GitHub's request limit was reached. Please try again in a few minutes, or browse the repositories on GitHub.";
        } else if (response.status === 404) {
          message = "The GitHub profile could not be found. Please browse the repositories on GitHub instead.";
        } else if (response.status >= 500) {
          message = apiError
            ? `${apiError} Please try again shortly.`
            : "GitHub is temporarily unavailable. Please try again shortly.";
        } else {
          message = apiError || `Request failed (${response.status}).`;
        }
        throw Object.assign(new Error(message), { rateLimited });
      }

      const data: ApiResponse = await response.json();
      if (requestId !== requestIdRef.current) return;

      setRepos(Array.isArray(data.repos) ? data.repos : []);
      if (data.pagination) {
        setPagination(data.pagination);
      }
    } catch (err) {
      if (controller.signal.aborted || requestId !== requestIdRef.current) {
        return;
      }
      const rateLimited =
        typeof err === "object" &&
        err !== null &&
        "rateLimited" in err &&
        Boolean((err as { rateLimited?: boolean }).rateLimited);
      setError({
        message:
          err instanceof Error
            ? err.message
            : "Failed to load public repositories.",
        rateLimited,
      });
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

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-900/60 bg-red-950/30 p-6 text-center"
      >
        <p className="text-red-200">
          {error.rateLimited
            ? "GitHub's rate limit was reached."
            : "Could not load repositories from GitHub right now."}
        </p>
        <p className="mt-1 text-sm text-red-300/80">{error.message}</p>
        <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fetchRepos(requestedPage)}
            className="min-h-11 border-gray-600 bg-transparent text-white hover:bg-white hover:text-black"
          >
            Try again
          </Button>
          <a
            href={`${GITHUB_PROFILE_URL}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm text-gray-300 underline decoration-gray-600 underline-offset-4 hover:text-white"
          >
            Browse repositories on GitHub
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div>
      {repos.length === 0 ? (
        <p className="rounded-xl border border-gray-800 bg-gray-900/50 p-6 text-center text-sm text-gray-400">
          No public repositories returned by GitHub right now.{" "}
          <a
            href={`${GITHUB_PROFILE_URL}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-gray-200 underline decoration-gray-600 underline-offset-4 hover:text-white"
          >
            View the GitHub profile instead
            <span className="sr-only"> (opens in new tab)</span>
          </a>
          .
        </p>
      ) : (
        <ul
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          aria-busy={pageLoading}
        >
          {repos.map((repo) => {
            const topics = Array.isArray(repo.topics) ? repo.topics : [];
            return (
            <li key={repo.id} className="h-full">
              <article className="flex h-full flex-col rounded-xl border border-gray-800 bg-gray-900/50 p-5 transition-colors hover:bg-gray-900/70">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="min-w-0 break-words text-base font-semibold text-white">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
                    >
                      {repo.name}
                      <span className="sr-only">
                        {" "}
                        repository on GitHub (opens in new tab)
                      </span>
                    </a>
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

                <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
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

                <div className="flex flex-wrap gap-3">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-gray-200 underline decoration-gray-600 underline-offset-4 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    View repository
                    <span className="sr-only">
                      {" "}
                      {repo.name} on GitHub (opens in new tab)
                    </span>
                  </a>
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-gray-400 underline decoration-gray-700 underline-offset-4 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      External link
                      <span className="sr-only">
                        {" "}
                        for {repo.name} (opens in new tab)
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
          className="mt-8 flex flex-col items-center gap-3"
        >
          <p className="text-sm text-gray-400">
            Page {pagination.currentPage} of {pagination.totalPages}
          </p>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!pagination.hasPrevPage || pageLoading}
              onClick={() => fetchRepos(pagination.currentPage - 1)}
              className="min-h-11 border-gray-600 bg-transparent text-white hover:bg-white hover:text-black disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Previous page
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!pagination.hasNextPage || pageLoading}
              onClick={() => fetchRepos(pagination.currentPage + 1)}
              className="min-h-11 border-gray-600 bg-transparent text-white hover:bg-white hover:text-black disabled:opacity-50"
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
