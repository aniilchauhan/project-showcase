export interface GitHubStats {
  stars: number;
  forks: number;
}

export async function fetchGitHubStats(repoPath: string): Promise<GitHubStats | null> {
  try {
    // repoPath should be like "owner/repo"
    const response = await fetch(`https://api.github.com/repos/${repoPath}`);
    if (!response.ok) return null;
    
    const data = await response.json();
    return {
      stars: data.stargazers_count,
      forks: data.forks_count,
    };
  } catch (error) {
    console.error("GitHub Fetch Error:", error);
    return null;
  }
}
