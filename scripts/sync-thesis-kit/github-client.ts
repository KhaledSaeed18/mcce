import { THESIS_KIT_REPO } from "../../src/config/thesis-kit";

export type FetchLike = (url: string, init?: RequestInit) => Promise<Response>;

const API_ROOT = `https://api.github.com/repos/${THESIS_KIT_REPO}`;
const RAW_ROOT = `https://raw.githubusercontent.com/${THESIS_KIT_REPO}`;

/** A generic client name: the sync never identifies a person. */
const USER_AGENT = "mcce-site-thesis-kit-sync";

export interface GithubClient {
  api: <T>(path: string) => Promise<T>;
  raw: (ref: string, path: string) => Promise<string>;
}

export function createGithubClient(
  fetchImpl: FetchLike,
  token?: string
): GithubClient {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": USER_AGENT,
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  async function get(url: string): Promise<Response> {
    const response = await fetchImpl(url, { headers });
    if (!response.ok) {
      throw new Error(`${url} answered ${response.status}`);
    }
    return response;
  }

  return {
    api: async <T>(path: string) =>
      (await (await get(`${API_ROOT}${path}`)).json()) as T,
    raw: async (ref, path) =>
      (await get(`${RAW_ROOT}/${encodeURIComponent(ref)}/${path}`)).text(),
  };
}
