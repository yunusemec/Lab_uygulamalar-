export type ProjectTag =
  | 'React'
  | 'TypeScript'
  | 'JavaScript'
  | 'Node.js'
  | 'CSS'
  | 'HTML'
  | 'API'
  | 'Git'
  | string

export interface Project {
  id: number
  title: string
  description: string
  tags: ProjectTag[]
  githubUrl?: string
  liveUrl?: string
}

export interface Skill {
  name: string
  level?: 'beginner' | 'intermediate' | 'advanced'
}

export interface ContactForm {
  name: string
  email: string
  message: string
}
