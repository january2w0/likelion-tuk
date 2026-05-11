export default function DocsPage({ params }: { params: { slug?: string[] } }) {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-4xl font-bold mb-6">기술 문서</h1>
      <p className="text-muted-foreground">
        {params.slug ? `문서 경로: ${params.slug.join('/')}` : '문서 메인 페이지'}
      </p>
    </div>
  );
}
