export default function StaticLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="prose dark:prose-invert prose-headings:font-headline prose-h1:text-4xl prose-h1:font-bold prose-h2:font-semibold">
        {children}
      </div>
    </div>
  );
}
