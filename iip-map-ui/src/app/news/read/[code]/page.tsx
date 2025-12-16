import NewsDetailArea from "@/components/news/NewsDetailArea";
import type { Metadata } from 'next';

// export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
//   return {
//     title: `Tin tức - IIPMap.AI`,
//     description: 'Tin tức về khu công nghiệp và đầu tư',
//   };
// }

const NewsDetailPage = () => {
  return <NewsDetailArea />;
};

export default NewsDetailPage;
