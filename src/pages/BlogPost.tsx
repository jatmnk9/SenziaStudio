import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { posts } from '@/pages/Blog';
import ScrollReveal from '@/components/ScrollReveal';

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <main className="pt-20 min-h-screen flex items-center justify-center">
        <p className="font-body text-muted-foreground">Artículo no encontrado.</p>
      </main>
    );
  }

  // Find related posts (exclude current)
  const related = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <main className="pt-20">
      {/* Back */}
      <div className="max-w-4xl mx-auto px-6 pt-8">
        <Link to="/blog" className="inline-flex items-center gap-2 text-xs font-body font-medium tracking-overline uppercase text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={14} /> Volver al blog
        </Link>
      </div>

      {/* Hero image */}
      <div className="max-w-5xl mx-auto px-6 mt-8">
        <img src={post.image} alt={post.title} className="w-full aspect-[21/9] object-cover" />
      </div>

      {/* Article */}
      <article className="max-w-3xl mx-auto px-6 py-16">
        <ScrollReveal>
          <p className="font-body font-medium text-[10px] tracking-overline uppercase text-secondary mb-2">{post.category}</p>
          <p className="font-body font-light text-[10px] tracking-overline uppercase text-muted-foreground mb-6">{post.date}</p>
          <h1 className="font-body font-medium text-3xl md:text-4xl mb-8 leading-tight">{post.title}</h1>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="prose-senzia">
            {post.content.split('\n\n').map((paragraph, i) => {
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return (
                  <h3 key={i} className="font-body font-medium text-lg mt-10 mb-4">
                    {paragraph.replace(/\*\*/g, '')}
                  </h3>
                );
              }
              if (paragraph.match(/^\*\*.+\*\*$/m)) {
                const parts = paragraph.split(/\*\*/);
                return (
                  <div key={i} className="mb-6">
                    {parts.map((part, j) =>
                      j % 2 === 1 ? (
                        <h3 key={j} className="font-body font-medium text-lg mt-10 mb-3">{part}</h3>
                      ) : part.trim() ? (
                        <p key={j} className="font-body font-light text-base leading-relaxed text-foreground/80">{part}</p>
                      ) : null
                    )}
                  </div>
                );
              }
              return (
                <p key={i} className="font-body font-light text-base leading-relaxed text-foreground/80 mb-6">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </ScrollReveal>
      </article>

      {/* Related posts */}
      <section className="bg-muted py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-body font-medium text-xl tracking-overline uppercase text-center mb-12">Artículos Relacionados</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((r) => (
              <Link key={r.slug} to={`/blog/${r.slug}`} className="group block">
                <div className="overflow-hidden mb-4">
                  <img src={r.image} alt={r.title} className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <p className="font-body font-medium text-[10px] tracking-overline uppercase text-secondary mb-1">{r.category}</p>
                <h3 className="font-body font-medium text-base mb-1 group-hover:text-secondary transition-colors">{r.title}</h3>
                <span className="font-body font-medium text-xs tracking-overline uppercase text-muted-foreground">Leer más →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default BlogPost;
