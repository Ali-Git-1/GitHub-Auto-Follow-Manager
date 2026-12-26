import "dotenv/config";
const API_URL = "https://api.github.com";
const API_VERSION = "2026-03-10";

const token = process.env.GITHUB_TOKEN;

if (!token) {
  throw new Error("GITHUB_TOKEN is missing from .env");
}

async function githubRequest(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": API_VERSION,
      ...options.headers,
    },
  });

  if (!response.ok && response.status !== 204) {
    const error = await response.json().catch(() => ({}));

    throw new Error(
      `GitHub API Error (${response.status}): ${
        error.message || response.statusText
      }`,
    );
  }

  return response.status === 204 ? null : response.json();
}

// Get authenticated account
export async function getAuthenticatedUser() {
  return githubRequest("/user");
}

// Get all followers
export async function getFollowers() {
  return getPaginatedUsers("/user/followers");
}

// Get all following users
export async function getFollowing() {
  return getPaginatedUsers("/user/following");
}

// Handle pagination
async function getPaginatedUsers(endpoint) {
  const users = [];
  let page = 1;

  while (true) {
    const data = await githubRequest(`${endpoint}?per_page=100&page=${page}`);

    users.push(...data);

    if (data.length < 100) break;

    page++;
  }

  return users.map((user) => user.login);
}

// Check following status
export async function isFollowing(username) {
  try {
    await githubRequest(`/user/following/${encodeURIComponent(username)}`);

    return true;
  } catch (error) {
    if (error.message.includes("(404)")) {
      return false;
    }

    throw error;
  }
}

// Follow a user
export async function followUser(username) {
  return githubRequest(`/user/following/${encodeURIComponent(username)}`, {
    method: "PUT",
    body: "",
  });
}

// Unfollow a user
export async function unfollowUser(username) {
  return githubRequest(`/user/following/${encodeURIComponent(username)}`, {
    method: "DELETE",
  });
}
