// Trang chủ — đúng thứ tự 16 mục. LeadGate là modal, render 1 lần ở cuối page.
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TableOfContents from '@/components/TableOfContents';
import SelectedWorks from '@/components/SelectedWorks';
import QuickSummary from '@/components/QuickSummary';
import About from '@/components/About';
import Process from '@/components/Process';
import Experience from '@/components/Experience';
import ProjectFolder from '@/components/ProjectFolder';
import AgentConsole from '@/components/AgentConsole';
import CaseStudies from '@/components/CaseStudies';
import ToolboxGallery from '@/components/ToolboxGallery';
import EducationPlan from '@/components/EducationPlan';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import LeadGate from '@/components/LeadGate';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TableOfContents />
        <SelectedWorks />
        <QuickSummary />
        <About />
        <Process />
        <Experience />
        <ProjectFolder />
        <AgentConsole />
        <CaseStudies />
        <ToolboxGallery />
        <EducationPlan />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <LeadGate />
    </>
  );
}
