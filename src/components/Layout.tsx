import type { ReactNode } from 'react';
import { MessageCircle } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import Cursor from './Cursor';
import Preloader from './Preloader';
import { waLink } from '../data/site';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Preloader />
      <Cursor />
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <a className="wa-float" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
        <MessageCircle size={20} />
        <span>WhatsApp</span>
      </a>
    </>
  );
}