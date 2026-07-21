import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowLeft, Share2 } from 'lucide-react';
import { getJournalBySlug, journalPosts, getProductBySlug } from '../data/products';
import { useToast } from '../context/ToastContext';
import PageLayout from '../components/PageLayout';
import ProductGrid from '../components/ProductGrid';
import Newsletter from '../sections/Newsletter';
import Image from '../components/Image';

const JournalArticle = () => {
  const { slug } = useParams();
  const { showToast } = useToast();
  const post = getJournalBySlug(slug);

  if (!post) {
    return (
      <PageLayout>
        <div className="min-h-screen pt-[160px] flex flex-col items-center justify-center text-center px-4">
          <p className="font-serif italic text-4xl text-espresso/40 mb-4">Article not found.</p>
          <Link to="/journal" className="text-xs uppercase tracking-widest hover:text-gold transition-colors">Return to Journal</Link>
        </div>
      </PageLayout>
    );
  }

  const related = journalPosts.filter(p => p.slug !== post.slug).slice(0, 3);
  const relatedProducts = (post.relatedSlugs || [])
    .map(s => getProductBySlug(s))
    .filter(Boolean)
    .slice(0, 4);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Article link copied.', 'info');
  };

  return (
    <PageLayout>
      <Helmet>
        <title>{post.title} | Viora Journal</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <div className="pt-[140px] lg:pt-[160px] bg-ivory">
        {/* Back link */}
        <div className="max-w-4xl mx-auto px-4 pt-8">
          <Link
            to="/journal"
            className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-espresso/50 hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft size={14} /> The Journal
          </Link>
        </div>

        {/* Hero Image */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 mb-16">
          <div className="w-full aspect-[16/7]">
            <Image src={post.image} alt={post.title} className="w-full h-full object-cover" loading="eager" />
          </div>
        </div>

        {/* Article Content */}
        <article className="max-w-3xl mx-auto px-4 pb-24">
          {/* Meta */}
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-espresso/50 mb-6">
            <span className="text-gold">{post.category}</span>
            <span>/</span>
            <span>{post.date}</span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-6">{post.title}</h1>

          <div className="flex items-center justify-between mb-12 pb-8 border-b border-espresso/10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest">{post.author}</p>
            </div>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-espresso/50 hover:text-gold transition-colors"
            >
              <Share2 size={14} /> Share
            </button>
          </div>

          {/* Body Paragraphs */}
          <div className="flex flex-col gap-6">
            {post.content.map((para, i) => (
              <p key={i} className="font-serif text-lg text-espresso/80 leading-[1.8]">{para}</p>
            ))}
          </div>
        </article>

        {/* Shop The Story */}
        {relatedProducts.length > 0 && (
          <section className="py-16 md:py-24 px-4 lg:px-8 bg-espresso/5 border-t border-espresso/10">
            <div className="max-w-7xl mx-auto">
              <h4 className="text-[10px] uppercase tracking-widest text-gold font-semibold mb-2">Shop The Story</h4>
              <h2 className="text-3xl md:text-4xl font-serif font-light mb-12">Pieces Featured.</h2>
              <ProductGrid products={relatedProducts} columns={4} />
            </div>
          </section>
        )}

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="py-16 md:py-24 px-4 lg:px-8 border-t border-espresso/10">
            <div className="max-w-7xl mx-auto">
              <h4 className="text-[10px] uppercase tracking-widest text-gold font-semibold mb-2">Continue Reading</h4>
              <h2 className="text-3xl md:text-4xl font-serif font-light mb-12">More from The Journal.</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {related.map(p => (
                  <Link key={p.id} to={`/journal/${p.slug}`} className="group block">
                    <div className="aspect-[4/3] w-full overflow-hidden mb-5">
                      <Image 
                        src={p.image} 
                        alt={p.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      />
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-gold font-semibold mb-2">{p.category}</p>
                    <h3 className="font-serif italic text-xl group-hover:text-gold transition-colors">{p.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <Newsletter />
      </div>
    </PageLayout>
  );
};

export default JournalArticle;
