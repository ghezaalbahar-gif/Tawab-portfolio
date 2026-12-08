import { useParams, Navigate } from 'react-router-dom'
import { projects } from '@/lib/projects'
import { DetailPage } from '@/components/detail/detail-page'

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1) return <Navigate to="/" replace />
  return <DetailPage item={projects[index]} next={projects[(index + 1) % projects.length]} />
}
