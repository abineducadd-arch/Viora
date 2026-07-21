import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useToast } from '../context/ToastContext';
import PageLayout from '../components/PageLayout';

// Visual Assets
import heroImg from '../assets/journal/hero.png';
import stack1Img from '../assets/journal/stack_1.png';
import stack2Img from '../assets/journal/stack_2.png';
import stack3Img from '../assets/journal/stack_3.png';
import dispatchFeaturedImg from '../assets/journal/dispatch_featured.png';
import dispatchSidebar1Img from '../assets/journal/dispatch_sidebar_1.png';
import dispatchSidebar2Img from '../assets/journal/dispatch_sidebar_2.png';
import coastlineBgImg from '../assets/journal/coastline_bg.png';

const JournalPage = () => {
  const { showToast } = useToast();
  const parallaxImgRef = useRef(null);

  // Parallax scroll interaction on hero image
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      if (parallaxImgRef.current) {
        parallaxImgRef.current.style.transform = `translateY(${scrolled * 0.05}px) scale(1.05)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for scroll reveal animations using standard reveal-up pattern
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-up');
    revealElements.forEach(el => observer.observe(el));

    // Instant trigger first item on load
    revealElements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('active');
      }, index * 80);
    });

    return () => {
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  const handleArticleClick = (title) => {
    showToast(`Loading article: "${title}"...`, 'info');
  };

  const handleCuratedLookClick = (lookId) => {
    showToast(`Curated stack styling checklist "${lookId}" added to moodboard.`, 'success');
  };

  return (
    <PageLayout>
      <Helmet>
        <title>The Journal | VIORA</title>
        <meta name="description" content="Explore Viora's Journal Issue No. 04: Quiet Opulence. Hand-crafted styling stacks, atelier blueprints, and heritage chronicles." />
      </Helmet>

      <div className="max-w-container-max mx-auto overflow-x-hidden">
        
        {/* Hero Section */}
        <section className="px-margin-desktop pt-32 pb-20 border-b border-outline-variant/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="col-span-12 lg:col-span-7 reveal-up">
              <span className="font-label-sm text-label-sm uppercase tracking-[0.3em] mb-unit text-on-surface-variant block">
                THE JOURNAL • ISSUE NO. 04
              </span>
              <h1 className="font-display-xl text-display-xl mb-gutter leading-tight">
                Quiet<br /><span className="italic font-serif">Opulence.</span>
              </h1>
              <p className="font-body-lg text-body-lg max-w-xl text-on-surface-variant leading-relaxed">
                Exploring the intersection of heritage craftsmanship and modern silhouettes. A season of reflection, redefined by the weight of gold and the clarity of stones.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-5 flex justify-end mt-12 lg:mt-0 reveal-up" style={{ transitionDelay: '150ms' }}>
              <div className="w-full aspect-[4/5] overflow-hidden bg-surface-container shadow-md">
                <img 
                  ref={parallaxImgRef}
                  className="w-full h-full object-cover transform scale-105 transition-transform duration-[1500ms] ease-out" 
                  src={heroImg} 
                  alt="Editorial showcasing stacked gold rings on hands"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Feature: The Art of the Stack */}
        <section className="bg-primary text-on-primary py-section-gap px-margin-desktop overflow-hidden">
          <div className="text-center max-w-4xl mx-auto mb-20 reveal-up">
            <p className="font-label-sm text-label-sm uppercase tracking-[0.4em] text-on-primary-container mb-unit">STYLING THE COLLECTION</p>
            <h2 className="font-headline-lg text-headline-lg mb-gutter">
              The Art of the Stack.<br /><span className="italic">Three silhouettes. Infinite possibilities.</span>
            </h2>
            <p className="font-body-md text-body-md opacity-70">
              An expression of personal style. Layer textures, mix metals, and define your own silhouette.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-gutter">
            
            {/* Card 1 */}
            <div 
              onClick={() => handleCuratedLookClick('Look I: Sunlight Horizon')}
              className="group relative overflow-hidden aspect-[3/4] cursor-pointer reveal-up"
            >
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                src={stack1Img} 
                alt="Golden hour shot highlighting geometric hand rings"
                loading="lazy"
              />
              <div className="absolute top-gutter left-gutter">
                <span className="bg-surface/90 text-primary font-label-sm text-label-sm px-4 py-2 uppercase tracking-widest text-[10px] font-medium shadow-sm">
                  CURATED LOOK
                </span>
              </div>
            </div>

            {/* Card 2 - Offset Stack */}
            <div 
              onClick={() => handleCuratedLookClick('Look II: Heritage Emerald & Ruby')}
              className="group relative overflow-hidden aspect-[3/4] cursor-pointer md:translate-y-12 reveal-up" 
              style={{ transitionDelay: '150ms' }}
            >
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                src={stack2Img} 
                alt="Emerald and ruby ring combinations styling stacks"
                loading="lazy"
              />
              <div className="absolute top-gutter left-gutter">
                <span className="bg-surface/90 text-primary font-label-sm text-label-sm px-4 py-2 uppercase tracking-widest text-[10px] font-medium shadow-sm">
                  CURATED LOOK
                </span>
              </div>
            </div>

            {/* Card 3 */}
            <div 
              onClick={() => handleCuratedLookClick('Look III: Cable Layering')}
              className="group relative overflow-hidden aspect-[3/4] cursor-pointer reveal-up" 
              style={{ transitionDelay: '300ms' }}
            >
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                src={stack3Img} 
                alt="Stacked wrist gold chains and spiral rings"
                loading="lazy"
              />
              <div className="absolute top-gutter left-gutter">
                <span className="bg-surface/90 text-primary font-label-sm text-label-sm px-4 py-2 uppercase tracking-widest text-[10px] font-medium shadow-sm">
                  CURATED LOOK
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Layout Dispatches */}
        <section className="px-margin-desktop py-section-gap mt-12 md:mt-0">
          <div className="flex justify-between items-end mb-20 border-b border-outline-variant/30 pb-gutter reveal-up">
            <h2 className="font-headline-md text-headline-md">Studio Dispatches</h2>
            <button 
              onClick={() => handleArticleClick('All Chronicles')}
              className="font-label-sm text-label-sm text-primary hover:opacity-60 transition-opacity pb-1 uppercase tracking-widest border-b border-primary cursor-pointer"
            >
              View All Articles
            </button>
          </div>
          <div className="grid grid-cols-12 gap-gutter">
            
            {/* Main Featured Article */}
            <article 
              onClick={() => handleArticleClick('The Architecture of Adornment')}
              className="col-span-12 lg:col-span-8 group cursor-pointer reveal-up"
            >
              <div className="aspect-[16/9] overflow-hidden mb-gutter bg-surface-container">
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  src={dispatchFeaturedImg} 
                  alt="Jewelry sketches, gold links, and loose pearls workbench table"
                  loading="lazy"
                />
              </div>
              <div className="max-w-2xl">
                <p className="font-label-sm text-label-sm text-secondary mb-unit uppercase tracking-widest">INSIDE THE STUDIO</p>
                <h3 className="font-headline-md text-headline-md mb-unit group-hover:italic transition-all">The Architecture of Adornment</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-gutter">
                  An intimate look at the 200-hour process behind the Eternity collier, where every link is hand-forged in 18k recycled gold.
                </p>
                <span className="font-label-sm text-label-sm border-b border-primary pb-1 group-hover:opacity-60 transition-opacity uppercase tracking-widest">Read More</span>
              </div>
            </article>

            {/* Side Sidebar Articles */}
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-section-gap lg:gap-gutter">
              {/* Sidebar Article 1 */}
              <article 
                onClick={() => handleArticleClick('A Lightness of Being')}
                className="group cursor-pointer reveal-up" 
                style={{ transitionDelay: '150ms' }}
              >
                <div className="aspect-square overflow-hidden mb-unit bg-surface-container">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src={dispatchSidebar1Img} 
                    alt="Spring muse photoshoot presenting large gold earrings"
                    loading="lazy"
                  />
                </div>
                <p className="font-label-sm text-label-sm text-secondary mb-unit uppercase tracking-widest">SPRING MUSE</p>
                <h4 className="font-headline-md text-headline-md text-2xl group-hover:italic transition-all">A Lightness of Being</h4>
              </article>
              
              {/* Sidebar Article 2 */}
              <article 
                onClick={() => handleArticleClick('The Language of Layers')}
                className="group cursor-pointer reveal-up" 
                style={{ transitionDelay: '300ms' }}
              >
                <div className="aspect-square overflow-hidden mb-unit bg-surface-container">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src={dispatchSidebar2Img} 
                    alt="Three gold cable layered chains rest against white silk blouse"
                    loading="lazy"
                  />
                </div>
                <p className="font-label-sm text-label-sm text-secondary mb-unit uppercase tracking-widest">STYLE NOTES</p>
                <h4 className="font-headline-md text-headline-md text-2xl group-hover:italic transition-all">The Language of Layers</h4>
              </article>
            </div>
          </div>
        </section>

        {/* Pull Quote Section */}
        <section className="py-section-gap px-margin-desktop text-center border-t border-outline-variant/30 reveal-up">
          <div className="max-w-4xl mx-auto">
            <span className="material-symbols-outlined text-4xl text-secondary/40 mb-gutter select-none" style={{ fontVariationSettings: "'FILL' 1" }}>
              format_quote
            </span>
            <blockquote className="font-headline-lg text-headline-lg italic mb-gutter leading-relaxed text-balance">
              "Jewelry is the most intimate form of art. It lives on the body, moves with the wearer, and carries the weight of a thousand stories."
            </blockquote>
            <cite className="font-label-sm text-label-sm uppercase tracking-[0.3em] not-italic text-secondary font-medium">
              — ELÉONORE D'OR, CREATIVE DIRECTOR
            </cite>
          </div>
        </section>

        {/* Atmosphere / Conceptual Background Section */}
        <section className="h-[60vh] relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 z-0">
            <div 
              className="w-full h-full bg-cover bg-center opacity-40 scale-105"
              style={{ backgroundImage: `url(${coastlineBgImg})` }}
            ></div>
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
          <div className="relative z-10 text-center px-margin-desktop reveal-up">
            <h2 className="font-display-xl text-headline-lg md:text-display-xl mb-gutter text-primary">The Archive</h2>
            <p className="font-body-lg text-body-lg mb-gutter max-w-xl mx-auto text-on-surface-variant font-light italic">
              Step into the history of Viora. A curated digital vault of our most significant commissions since 1924.
            </p>
            <Link 
              to="/the-archive"
              className="px-gutter py-4 border border-primary font-label-sm text-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-500 cursor-pointer inline-block"
            >
              Enter the Vault
            </Link>
          </div>
        </section>

      </div>
    </PageLayout>
  );
};

export default JournalPage;
