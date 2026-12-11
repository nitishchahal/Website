import React from 'react'
import TestimonialSection from '../components/TestimonialSection'
import PageHero from '../components/PageHero'
import TestimonialsParallax from '../components/TestimonialsParallax'
import GlowingDivider from '../components/GlowingDivider'
import SEO from '../components/SEO'
import { ORGANIZATION, SITE_URL } from '../config/site'
import { breadcrumbList, webPageSchema } from '../utils/jsonLd'

const Testimonials = () => {
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: ORGANIZATION.name,
    url: SITE_URL,
    review: [
      {
        "@type": "Review",
        author: { "@type": "Person", name: "James K." },
        reviewBody:
          "Swap Infotech delivered a scalable enterprise platform with clean architecture and reliable delivery across our global rollout.",
        reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      },
      {
        "@type": "Review",
        author: { "@type": "Person", name: "Sarah M." },
        reviewBody:
          "Their team combined strong engineering with clear communication—ideal for complex AI and cloud integrations.",
        reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      },
    ],
  }

  return (
    <>
    <SEO
      title="Client Testimonials"
      description="Read what clients say about Swap Infotech's enterprise software, AI, and cloud development services."
      canonical={`${SITE_URL}/testimonial`}
      jsonLd={[
        webPageSchema({
          name: "Client Testimonials",
          description:
            "Read what clients say about Swap Infotech's enterprise software, AI, and cloud development services.",
          url: "/testimonial",
        }),
        breadcrumbList([
          { name: "Home", url: "/" },
          { name: "Testimonials", url: "/testimonial" },
        ]),
        reviewSchema,
      ]}
    />
    <div>
    <PageHero   
    title="Testimonials"
    breadcrumb="HOME / TESTIMONIALS"
    />
    <TestimonialSection/>
    <TestimonialsParallax/>
    <GlowingDivider/>
</div>
    </>
  )
}

export default Testimonials