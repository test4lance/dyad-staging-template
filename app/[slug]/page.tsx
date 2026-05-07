interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return [];
}

export default function ArticlePage({ params }: PageProps) {
  return <main>Article: {params.slug}</main>;
}
