import { BlogsSection } from '@/components/main/Blogs'
import ContactUs from '@/components/main/ContactUs'
import Hero from '@/components/main/Hero'
import Projects from '@/components/main/Projects'
import Skills from '@/components/main/Skills'
import Timeline from '@/components/main/Timeline'
import { Toaster } from 'react-hot-toast'
import { Metadata } from 'next'
import CertificationsSection from '@/components/main/Certifications'
import { AnalyticsDebug } from '@/components/analytics/AnalyticsDebug'
import InteractiveWrapper from '@/components/main/InteractiveWrapper'

export const metadata: Metadata = {
  title: 'Jerimy Gallagher - DevOps & Cloud Engineer Portfolio | AWS, Kubernetes, Docker',
  description: 'Professional DevOps and Cloud Engineer portfolio showcasing expertise in AWS, Kubernetes, Docker, CI/CD pipelines, and infrastructure automation. View my projects and experience.',
  alternates: {
    canonical: 'https://hasan-ashab.vercel.app',
  },
}

export default function Home() {
  return (
    <div className="min-h-screen min-w-screen" >
      {/* Hidden SEO content for better indexing */}
      <div className="sr-only">
        <h1>Jerimy Gallagher - Full Stack Specialist Portfolio</h1>
        <p>
          Welcome to my professional portfolio. I am a full-stack developer specializing in modern web applications and scalable digital solutions. My expertise includes frontend and backend development, React, Node.js, JavaScript/TypeScript, REST APIs, database management, and responsive UI/UX design. Explore my projects, technical skills, and professional experience in building efficient, user-focused applications.
        </p>
      </div>

      <InteractiveWrapper>
        <Hero />
        <Skills />
        <Timeline />
        {/* <CertificationsSection /> */}
        <Projects />
        <BlogsSection />
        <ContactUs />
        <Toaster position="bottom-right" />
      </InteractiveWrapper>

      {/* Temporary test components for analytics - remove in production */}
      {/* <AnalyticsDebug /> */}
    </div>
  )
}
