import { Route, Routes } from "react-router-dom";
import { SiteLayout } from "./components/SiteLayout";
import { HomePage } from "./pages/HomePage";
import { AboutPage, GetInvolvedPage, HonoursPage } from "./pages/AboutPages";
import { EventsPage, SocietiesPage, SpacPage } from "./pages/EventsPages";
import { GalleryPage } from "./pages/GalleryPage";
import { CertificatesPage } from "./pages/CertificatesPage";
import { BlogPage } from "./pages/BlogPage";
import { ContactPage } from "./pages/ContactPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { LeadershipPage } from "./pages/LeadershipPage";

export default function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/honours-and-achievements" element={<HonoursPage />} />
        <Route path="/get-involved" element={<GetInvolvedPage />} />
        <Route path="/societies" element={<SocietiesPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/spac" element={<SpacPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/certificates" element={<CertificatesPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/leadership" element={<LeadershipPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteLayout>
  );
}
