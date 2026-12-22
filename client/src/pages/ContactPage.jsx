import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import ContactSection from '../components/ContactSection.jsx';

export default function ContactPage() {
  return (
    <div className="folio">
      <Navbar />
      <main className="folio-shell folio-page">
        <header className="folio-page__mast">
          <h1 className="folio-display">Get in touch</h1>
          <p className="folio-lead">For opportunities, project questions, and collaborations.</p>
        </header>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
