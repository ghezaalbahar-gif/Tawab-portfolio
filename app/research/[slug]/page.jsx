import { useParams, Navigate } from 'react-router-dom'
import { research } from '@/lib/research'
import { DetailPage } from '@/components/detail/detail-page'

export default function ResearchDetail() {
  const { slug } = useParams()
  const index = research.findIndex((item) => item.slug === slug)
  if (index === -1) return <Navigate to="/" replace />
  return <DetailPage item={research[index]} next={research[(index + 1) % research.length]} />
}
