import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { socialLinks } from '../constants/socialLinks';
import { dvCredentialSchema } from '../data/datavalleyCredentials';

const SEO = ({ 
  title: propTitle, 
  description = "Official portfolio of TheNameIsBhagavan — Software Engineer & AI/Data Science Trainer at Data Valley Training, Placements & IT Solutions. Working across software engineering, intelligent application development, and Artificial Intelligence.", 
  type = "website", 
  image = "/og-image.jpg",
  article = null
}) => {
  const { pathname } = useLocation();
  const canonicalUrl = `https://thenameisbhagavan.in${pathname === '/' ? '' : pathname}`;
  
  // Enforce TNB Brand Title System
  const brandTitles = {
    '/': 'TheNameIsBhagavan — Software Engineer & AI/Data Science Trainer',
    '/work': 'Work — TheNameIsBhagavan | AI Solutions & Applied Engineering Systems',
    '/experience': 'Experience — TheNameIsBhagavan | Data Valley Training, Placements & IT Solutions · Software Engineer & Trainer',
    '/innovation': 'Innovation — TheNameIsBhagavan | Technical Growth & Applied AI',
    '/credentials': 'Credentials — TheNameIsBhagavan | Verified Academic & AI Certifications',
    '/ecosystem': 'Technology Ecosystem — TheNameIsBhagavan | AI & Data Science Stack',
    '/vision': 'Vision — TheNameIsBhagavan | Engineering Principles & Systems',
    '/journal': 'Engineering Journal — TheNameIsBhagavan',
    '/connect': 'Connect — TheNameIsBhagavan | Software Engineering, AI & Technical Training',
    '/resume': 'Resume — TheNameIsBhagavan | Software Engineer & AI/Data Science Trainer',
    '/academic-archive': 'Academic Archive — TheNameIsBhagavan | Verified Educational Records',
    '/signal': 'Signal — TheNameIsBhagavan | Professional Capability & Field Notes'
  };

  // Check if it's a specific project or article page to maintain custom titles if needed,
  // but generally enforce the brand mapping for core pages.
  const isCorePage = brandTitles[pathname];
  const finalTitle = isCorePage ? brandTitles[pathname] : (propTitle || 'TheNameIsBhagavan');
  
  const keywords = "TheNameIsBhagavan, Bhagavan, Software Engineer, AI Data Science Trainer, AI Solutions Developer, Data Valley Training Placements & IT Solutions, Generative AI, Machine Learning Engineer, Python Developer, FastAPI, Prompt Engineering, Agentic AI, DV Labs, CareerOS, AuraOS, VERITAS, VoltDrive, Portfolio, India, Andhra Pradesh, JNTUK";

  // Person Schema
  const personSchema = {
    "@type": "Person",
    "@id": "https://thenameisbhagavan.in/#person",
    "name": "Siva Satya Sai Bhagavan Gopalajosyula",
    "alternateName": "TheNameIsBhagavan",
    "url": "https://thenameisbhagavan.in",
    "image": "https://thenameisbhagavan.in/og-image.jpg",
    "jobTitle": "Software Engineer & AI/Data Science Trainer",
    "description": "Software Engineer and AI Solutions Developer at Data Valley Training, Placements & IT Solutions, working across software engineering, intelligent application development, and Artificial Intelligence. Alongside development, I deliver practical technical training in Python, Data Science, Machine Learning, and Generative AI, connecting engineering concepts with real-world implementation.",
    "worksFor": {
      "@type": "Organization",
      "name": "Data Valley Training, Placements & IT Solutions",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Vijayawada",
        "addressRegion": "Andhra Pradesh",
        "addressCountry": "IN"
      }
    },
    "alumniOf": [
      {
        "@type": "EducationalOrganization",
        "name": "Ramachandra College of Engineering (JNTUK)",
        "department": "Artificial Intelligence and Data Science"
      },
      {
        "@type": "EducationalOrganization",
        "name": "Sri Vidya Junior College, Gudivada"
      },
      {
        "@type": "EducationalOrganization",
        "name": "Montessori High School (EM), Gudivada"
      }
    ],
    "email": "thenameisbhagavan@gmail.com",
    "sameAs": [
      "https://www.linkedin.com/in/thenameisbhagavan/",
      "https://github.com/thenameisbhagavan",
      "https://x.com/nameisbhagavan",
      "https://www.instagram.com/thenameisbhagavan_",
      "https://www.youtube.com/@TheNameIsBhagavan"
    ],
    "knowsAbout": [
      "Artificial Intelligence",
      "Generative AI",
      "Agentic AI",
      "Machine Learning",
      "Large Language Models",
      "Python",
      "FastAPI",
      "React",
      "Node.js",
      "MongoDB",
      "JavaScript",
      "Full Stack Development",
      "Software Engineering",
      "System Design",
      "REST APIs"
    ]
  };

  // Verifiable credentials (Data Valley) on the pages that present them
  if (pathname === '/' || pathname === '/credentials' || pathname === '/resume') {
    personSchema.hasCredential = dvCredentialSchema();
  }

  // Organization Schema
  const organizationSchema = {
    "@type": "Organization",
    "@id": "https://thenameisbhagavan.in/#organization",
    "name": "TheNameIsBhagavan",
    "url": "https://thenameisbhagavan.in",
    "founder": {
      "@id": "https://thenameisbhagavan.in/#person"
    },
    "sameAs": [
      "https://www.linkedin.com/in/thenameisbhagavan/",
      "https://github.com/thenameisbhagavan",
      "https://x.com/nameisbhagavan",
      "https://www.instagram.com/thenameisbhagavan_",
      "https://www.youtube.com/@TheNameIsBhagavan"
    ]
  };

  // WebSite Schema
  const websiteSchema = {
    "@type": "WebSite",
    "@id": "https://thenameisbhagavan.in/#website",
    "url": "https://thenameisbhagavan.in",
    "name": "TheNameIsBhagavan",
    "publisher": {
      "@id": "https://thenameisbhagavan.in/#organization"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://thenameisbhagavan.in/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  // WebPage Schema
  const webpageSchema = {
    "@type": "WebPage",
    "@id": `${canonicalUrl}/#webpage`,
    "url": canonicalUrl,
    "name": finalTitle,
    "description": description,
    "isPartOf": {
      "@id": "https://thenameisbhagavan.in/#website"
    },
    "about": {
      "@id": "https://thenameisbhagavan.in/#person"
    }
  };

  // Breadcrumb Schema
  const pathnames = pathname.split('/').filter((x) => x);
  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl}/#breadcrumb`,
    "itemListElement": pathnames.length === 0 ? [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://thenameisbhagavan.in/"
      }
    ] : [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://thenameisbhagavan.in/"
      },
      ...pathnames.map((value, index) => {
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        return {
          "@type": "ListItem",
          "position": index + 2,
          "name": value.charAt(0).toUpperCase() + value.slice(1),
          "item": `https://thenameisbhagavan.in${to}`
        };
      })
    ]
  };

  // Link breadcrumb to webpage
  webpageSchema.breadcrumb = { "@id": `${canonicalUrl}/#breadcrumb` };

  // Software Applications Schemas
  const softwareApplications = [
    {
      "@type": "SoftwareApplication",
      "@id": "https://careeros-thenameisbhagavan.vercel.app/#software",
      "name": "CareerOS",
      "applicationCategory": "Career Intelligence Platform",
      "operatingSystem": "Web",
      "url": "https://careeros-thenameisbhagavan.vercel.app/",
      "creator": { "@id": "https://thenameisbhagavan.in/#person" },
      "description": "Career Intelligence Platform"
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://aura-os-thenameisbhagavan.vercel.app/#software",
      "name": "AuraOS",
      "applicationCategory": "Personal Intelligence Operating System",
      "operatingSystem": "Web",
      "url": "https://aura-os-thenameisbhagavan.vercel.app/",
      "creator": { "@id": "https://thenameisbhagavan.in/#person" },
      "description": "Personal Intelligence Operating System"
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://veritas-thenameisbhagavan.vercel.app/#software",
      "name": "VERITAS",
      "applicationCategory": "Explainable AI Platform",
      "operatingSystem": "Web",
      "url": "https://veritas-thenameisbhagavan.vercel.app/",
      "creator": { "@id": "https://thenameisbhagavan.in/#person" },
      "description": "Explainable AI Platform"
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://voltdrive-thenameisbhagavan.vercel.app/#software",
      "name": "VoltDrive",
      "applicationCategory": "Electric Vehicle Platform",
      "operatingSystem": "Web",
      "url": "https://voltdrive-thenameisbhagavan.vercel.app/",
      "creator": { "@id": "https://thenameisbhagavan.in/#person" },
      "description": "Electric Vehicle Platform"
    }
  ];

  // Combined Graph for JSON-LD
  const graph = [
    personSchema,
    organizationSchema,
    websiteSchema,
    webpageSchema,
    breadcrumbSchema,
    ...softwareApplications
  ];

  if (article) {
    const articleKeywords = article.tags && article.tags.length > 0 
      ? article.tags.join(', ') 
      : "Engineering, Architecture, System Design";

    graph.push({
      "@type": "TechArticle",
      "@id": `${canonicalUrl}/#article`,
      "headline": article.seoTitle || article.title,
      "image": [
        `https://thenameisbhagavan.in${article.heroImage || article.coverImage || image}`
      ],
      "datePublished": article.published,
      "dateModified": article.updated,
      "author": {
        "@id": "https://thenameisbhagavan.in/#person"
      },
      "publisher": {
        "@id": "https://thenameisbhagavan.in/#organization"
      },
      "description": article.seoDescription || article.description,
      "keywords": articleKeywords,
      "mainEntityOfPage": {
        "@id": `${canonicalUrl}/#webpage`
      }
    });
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": graph
  };

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{finalTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Gopala Josyula Siva Satya Sai Bhagavan" />
      <meta name="author" content="TheNameIsBhagavan" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`https://thenameisbhagavan.in${image}`} />
      <meta property="og:site_name" content="TheNameIsBhagavan" />

      {/* Article-specific OG */}
      {article && article.published && (
        <meta property="article:published_time" content={article.published} />
      )}
      {article && article.updated && (
        <meta property="article:modified_time" content={article.updated} />
      )}
      {article && (
        <meta property="article:author" content="https://thenameisbhagavan.in" />
      )}
      {article && article.tags && article.tags.map((tag, i) => (
        <meta key={i} property="article:tag" content={tag} />
      ))}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`https://thenameisbhagavan.in${image}`} />
      <meta name="twitter:creator" content="@nameisbhagavan" />

      {/* Structured Data (JSON-LD) */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default SEO;
