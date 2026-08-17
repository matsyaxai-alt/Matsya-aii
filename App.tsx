import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { StudioSection } from './components/StudioSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { ProjectBriefModal } from './components/ProjectBriefModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { Project, ServiceItem, Testimonial, SiteSettings } from './types';
import {
  getPublishedProjects,
  getActiveServices,
  getPublishedTestimonials,
  getSiteSettings,
  INITIAL_SITE_SETTINGS,
  INITIAL_SERVICES
} from './services/supabase';

export default function App() {
  // Public data state
  const [settings, setSettings] = useState<SiteSettings>(INITIAL_SITE_SETTINGS);
  const [services, setServices] = useState<ServiceItem[]>(INITIAL_SERVICES);
  const [projects, setProjects] = useState<Project[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Modal states
  const [isBriefOpen, setIsBriefOpen] = useState<boolean>(false);
  const [selectedServiceForBrief, setSelectedServiceForBrief] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Load public website data from Supabase / defaults
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [settingsRes, servicesRes, projectsRes, testRes] = await Promise.all([
          getSiteSettings(),
          getActiveServices(),
          getPublishedProjects(),
          getPublishedTestimonials()
        ]);

        if (settingsRes.data) {
          setSettings(settingsRes.data);
        }
        if (servicesRes.data && servicesRes.data.length > 0) {
          setServices(servicesRes.data);
        }
        if (projectsRes.data) {
          setProjects(projectsRes.data);
        }
        if (testRes.data) {
          setTestimonials(testRes.data);
        }
      } catch (err) {
        console.error('Error loading Matsya AI data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Public Navbar */}
      <Navbar
        onStartProject={() => {
          setSelectedServiceForBrief('');
          setIsBriefOpen(true);
        }}
      />

      {/* Main Content */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero
          settings={settings}
          onStartProject={() => {
            setSelectedServiceForBrief('');
            setIsBriefOpen(true);
          }}
        />

        {/* 2. Portfolio / Selected Work Section */}
        <PortfolioSection
          projects={projects}
          onStartProject={() => {
            setSelectedServiceForBrief('');
            setIsBriefOpen(true);
          }}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 3. Capabilities & Services Section */}
        <ServicesSection
          services={services}
          onSelectService={(serviceName) => {
            setSelectedServiceForBrief(serviceName);
            setIsBriefOpen(true);
          }}
        />

        {/* 4. Studio Philosophy Section */}
        <StudioSection settings={settings} />

        {/* 5. Methodology & Process Section */}
        <ProcessSection />

        {/* 6. Testimonials Section (Only shown if real testimonials exist) */}
        <TestimonialsSection
          testimonials={testimonials}
          enabled={settings.enable_testimonials}
        />
      </main>

      {/* Public Footer */}
      <Footer
        settings={settings}
        onStartProject={() => {
          setSelectedServiceForBrief('');
          setIsBriefOpen(true);
        }}
      />

      {/* Project Brief Multi-Step Modal */}
      <ProjectBriefModal
        isOpen={isBriefOpen}
        onClose={() => setIsBriefOpen(false)}
        initialService={selectedServiceForBrief}
      />

      {/* Project Case Study Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartProject={() => {
          setSelectedProject(null);
          setIsBriefOpen(true);
        }}
      />
    </div>
  );
}
