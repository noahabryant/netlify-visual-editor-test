import PageContent from '@/components/PageContent';
import about from '@/content/pages/about.json';

export default function AboutPage() {
  return <PageContent objectId="content/pages/about.json" content={about} />;
}
