import type { Project, ProjectTag } from '../types/project'

export function getAllTags(projects: Project[]): ProjectTag[] {
  const tagSet = new Set<ProjectTag>()
  projects.forEach((p) => p.tags.forEach((t) => tagSet.add(t)))
  return Array.from(tagSet).sort()
}

export function filterByTag(projects: Project[], tag: ProjectTag): Project[] {
  return projects.filter((p) => p.tags.includes(tag))
}

export function sortByTitle(projects: Project[], order: 'asc' | 'desc' = 'asc'): Project[] {
  return [...projects].sort((a, b) =>
    order === 'asc'
      ? a.title.localeCompare(b.title, 'tr')
      : b.title.localeCompare(a.title, 'tr')
  )
}

export function searchProjects(projects: Project[], query: string): Project[] {
  const q = query.toLowerCase().trim()
  if (!q) return projects
  return projects.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  )
}

export function hasLiveUrl(project: Project): boolean {
  return !!project.liveUrl
}

export function groupByTag(projects: Project[]): Record<ProjectTag, Project[]> {
  const groups: Record<string, Project[]> = {}
  projects.forEach((p) => {
    p.tags.forEach((tag) => {
      if (!groups[tag]) groups[tag] = []
      groups[tag].push(p)
    })
  })
  return groups
}
