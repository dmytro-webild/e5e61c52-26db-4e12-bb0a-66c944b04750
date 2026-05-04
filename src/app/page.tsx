"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { CalendarDays, Clock, MapPin } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="small"
        sizing="medium"
        background="noiseDiagonalGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Dashboard",
          id: "timeline",
        },
        {
          name: "Manage",
          id: "teacher-dashboard",
        },
        {
          name: "Rooms",
          id: "rooms",
        },
        {
          name: "Support",
          id: "contact",
        },
      ]}
      brandName="SchedulePro"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "plain",
      }}
      title="Master Your Schedule, Effortlessly"
      description="Streamlined class management for educators and staff, featuring real-time tracking, intuitive room management, and comprehensive attendance tools."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/network-graphic-overlay-banner-laptop_53876-120748.jpg",
          imageAlt: "minimalist saas dashboard interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-accounting-sales-statistics-computer-display_482257-122982.jpg",
          imageAlt: "minimalist saas dashboard interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-studying-infographics-performance-metrics_482257-122632.jpg",
          imageAlt: "minimalist saas dashboard interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/empty-high-end-workspace-with-advanced-tech-tools-enhancing-productivity_482257-119752.jpg",
          imageAlt: "minimalist saas dashboard interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/gradient-ui-ux-elements-collection_23-2149053605.jpg",
          imageAlt: "minimalist saas dashboard interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/executive-manager-modern-office-engaged-infographics-analysis_482257-122660.jpg",
          imageAlt: "minimalist saas dashboard interface",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-view-image-desk-planner-calendar-laptop_1163-2588.jpg",
          imageAlt: "minimalist saas dashboard interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/planner-goals-habits-mobile-tracking-app_23-2148647112.jpg",
          imageAlt: "minimalist saas dashboard interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg",
          imageAlt: "minimalist saas dashboard interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/template-user-panel-dashboard_23-2148379704.jpg",
          imageAlt: "minimalist saas dashboard interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/dashboard-admin-panel-with-flat-design_23-2147863328.jpg",
          imageAlt: "minimalist saas dashboard interface",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/colorful-app-dashboard-with-flat-design_23-2147885383.jpg",
          imageAlt: "minimalist saas dashboard interface",
        },
      ]}
      tag="New Schedule UI v2.0"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/sales-assistant-planning-business-charts-digital-laptop-working-with-e-commerce-e-shopping-management-company-office-manager-using-statistics-develop-creative-project_482257-39076.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/computer-dark-room-with-graphs-screen_169016-54998.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/digital-dashboard_23-2151957114.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/business-leader-trader-searching-new-investment-solution_482257-116895.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/business-man-with-beard-working-hard-his-desk-office-motivated-man_482257-18758.jpg",
          alt: "User 5",
        },
      ]}
      avatarText="Trusted by 500+ teachers"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/modern-workspace-with-analytical-data-dashboards-displayed-devices_482257-126633.jpg",
          alt: "Brand 1",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/financial-program-user-interface-pc-screen-home-office-desk_482257-118861.jpg",
          alt: "Brand 2",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241207.jpg",
          alt: "Brand 3",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/luxurious-boardroom-space-within-multinational-company-used-meetings_482257-124520.jpg",
          alt: "Brand 4",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/executive-workspace-features-digital-dashboard-with-financial-charts_482257-123845.jpg",
          alt: "Brand 5",
        },
      ]}
    />
  </div>

  <div id="timeline" data-section="timeline">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Clock,
          title: "Real-time Tracking",
          description: "Dynamic progress bars show time elapsed for active sessions.",
        },
        {
          icon: MapPin,
          title: "Room Locations",
          description: "Interactive cards clearly indicate where each class is held.",
        },
        {
          icon: CalendarDays,
          title: "Date Picker",
          description: "Easily navigate through dates for full schedule visibility.",
        },
      ]}
      title="Interactive Class Timeline"
      description="Visualize your day with a vertical timeline featuring real-time progress indicators."
    />
  </div>

  <div id="teacher-dashboard" data-section="teacher-dashboard">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Specialized Teacher's Dashboard",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/business-dashboard-user-panel_23-2148360316.jpg",
          alt: "Dashboard Overview",
        },
      ]}
    />
  </div>

  <div id="rooms" data-section="rooms">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "room-a1",
          name: "Main Lecture Hall",
          price: "Available",
          imageSrc: "http://img.b2bpic.net/free-photo/view-futuristic-classroom-students_23-2150906134.jpg",
        },
        {
          id: "room-a2",
          name: "Science Lab B",
          price: "Reserved",
          imageSrc: "http://img.b2bpic.net/free-photo/teen-girls-taking-picture-reading-classmate_23-2147860652.jpg",
        },
        {
          id: "room-a3",
          name: "Computer Room 1",
          price: "Occupied",
          imageSrc: "http://img.b2bpic.net/free-photo/doctor-giving-presentation-team-interim-doctors_107420-84786.jpg",
        },
        {
          id: "room-a4",
          name: "Library Studio",
          price: "Available",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-colleagues-sitting-near-coffee-while-work-with-laptops_171337-16865.jpg",
        },
        {
          id: "room-a5",
          name: "Art Workshop",
          price: "Available",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-modern-home-office_1048-16765.jpg",
        },
        {
          id: "room-a6",
          name: "Conference Suite",
          price: "Occupied",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-laptop-hand-drawn-light-bulb-sticky-note-white-background_23-2148245939.jpg",
        },
      ]}
      title="Campus Facility Overview"
      description="Book and manage rooms in real-time."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "95%",
          title: "Attendance Rate",
          description: "Avg class attendance this week.",
          imageSrc: "http://img.b2bpic.net/free-photo/digital-devices-displaying-company-data_482257-119238.jpg",
        },
        {
          id: "2",
          value: "12",
          title: "Classes Rescheduled",
          description: "Total changes made manually.",
          imageSrc: "http://img.b2bpic.net/free-vector/medical-booking-app-concept_23-2148565808.jpg",
        },
        {
          id: "3",
          value: "48",
          title: "Rooms Active",
          description: "Currently utilized spaces.",
          imageSrc: "http://img.b2bpic.net/free-vector/interface-task-management-application_23-2148632023.jpg",
        },
      ]}
      title="Daily Performance Metrics"
      description="High-level insights into your scheduling efficiency."
    />
  </div>

  <div id="feedback" data-section="feedback">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Alex Smith",
          role: "Head Faculty",
          testimonial: "The dashboard has saved me hours of manual scheduling.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=kmx6z6",
        },
        {
          id: "2",
          name: "Sarah Lee",
          role: "Math Teacher",
          testimonial: "Very intuitive interface and clear room management.",
          imageSrc: "http://img.b2bpic.net/free-vector/professional-dashboard-user-panel_23-2148368370.jpg",
        },
        {
          id: "3",
          name: "John Doe",
          role: "History Dept.",
          testimonial: "Attendance tracking is a breeze now.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=dsb9qo",
        },
        {
          id: "4",
          name: "Maria Garcia",
          role: "Arts Faculty",
          testimonial: "Room bookings are now automated and transparent.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-property-engineer-searching-layout-details-laptop-office_482257-130146.jpg",
        },
        {
          id: "5",
          name: "David Kim",
          role: "Science Lab",
          testimonial: "Excellent tool for daily classroom workflows.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=fxq009",
        },
      ]}
      title="Trusted by Staff"
      description="Hear from educators using our system daily."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "How to mark attendance?",
          content: "Simply click the 'Mark Attendance' button on the teacher dashboard.",
        },
        {
          id: "q2",
          title: "Can I reschedule classes?",
          content: "Yes, use the edit icon on the timeline to select a new time slot.",
        },
        {
          id: "q3",
          title: "Is there a mobile view?",
          content: "The application is fully responsive on all mobile devices.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Common inquiries about platform usage."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      text="Need further help or training on the system? Get in touch with our support team today."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="SchedulePro"
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Features",
              href: "#",
            },
            {
              label: "Support",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Contact",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
