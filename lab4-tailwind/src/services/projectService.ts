import type { Project, ProjectTag } from '../types/project'

const DATA_URL = '/data/projects.json'

export async function fetchProjects(): Promise<Project[]> {
  const response = await fetch(DATA_URL)
  if (!response.ok) {
    throw new Error(`Projeler yüklenemedi: ${response.status}`)
  }
  return response.json()
}

export async function fetchProjectById(id: number): Promise<Project | undefined> {
  const projects = await fetchProjects()
  return projects.find((p) => p.id === id)
}

export async function fetchProjectsByTag(tag: ProjectTag): Promise<Project[]> {
  const projects = await fetchProjects()
  return projects.filter((p) => p.tags.includes(tag))
}
