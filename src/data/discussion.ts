export const repo = 'Dragonliu2018/dragon-life';

// Resolve once per static build. A missing app or an offline build leaves the
// direct Discussions link available without rendering a broken widget.
async function findDiscussion() {
  try {
    const response = await fetch('https://giscus.app/api/discussions/categories?repo=' + encodeURIComponent(repo), {
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return null;
    const data: { repositoryId: string; categories: { id: string; name: string }[] } = await response.json();
    const category = data.categories.find(c => c.name === 'Announcements');
    if (category && data.repositoryId) return { repoId: data.repositoryId, categoryId: category.id };
  } catch {
    return null;
  }
}

export const discussion = await findDiscussion();
