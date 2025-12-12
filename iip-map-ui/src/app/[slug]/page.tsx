import { notFound } from "next/navigation"
import ZoneDetailPageClient from "./ZoneDetailPageClient"

type ZonePageParams = { slug?: string | string[] }

// List of reserved routes that should NOT be handled by zone detail
const RESERVED_ROUTES = [
  'video', 'news', 'booking', 'about-us', 'contact-us', 
  'zones', 'market', 'activity', 'listings', 'planning', 
  'qna', 'services', 'api', '_next', 'favicon.ico'
]

export default function ZoneDetailPage({ params }: { params: ZonePageParams }) {
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug
  
  // If slug matches a reserved route, return 404
  if (slug && RESERVED_ROUTES.includes(slug.toLowerCase())) {
    notFound()
  }
  
  // Create a clean params object to avoid serialization issues
  const cleanParams: ZonePageParams = {
    slug: params.slug
  }
  
  return <ZoneDetailPageClient params={cleanParams} />
}
