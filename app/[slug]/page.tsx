export function generateStaticParams() {
  return [];
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <article>
      <h1>Article: {slug}</h1>
      <p>This is a placeholder article page. Dyad will generate the actual content and design.</p>
    </article>
  );
}
