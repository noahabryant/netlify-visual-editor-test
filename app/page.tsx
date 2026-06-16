import PageContent from '@/components/PageContent';
import home from '@/content/pages/home.json';

export default function HomePage() {
  return <PageContent objectId="content/pages/home.json" content={home} />;
}
