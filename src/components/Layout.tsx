import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Code2, Terminal, User, Check, Copy, X, Mail, Phone, Github, ClipboardList } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { motion, AnimatePresence } from "motion/react";

export function Header() {
  const location = useLocation();
  const pathname = location.pathname;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "AI Chat", path: "/chat" },
    { name: "Board", path: "/board" },
  ];

  const contactInfo = {
    email: "jaey0394@gmail.com",
    phone: "010-2429-0394",
    github: "https://github.com/JaeYeongJeong"
  };

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant">
        {/* Main Header Row */}
        <div className="max-w-7xl mx-auto h-16 px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <Code2 className="w-6 h-6 text-primary" />
            <span className="font-bold text-xl tracking-tight text-primary">DevJeong</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname === item.path ? "text-primary border-b-2 border-primary pb-1" : "text-zinc-500"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-primary hover:bg-primary-container text-on-primary px-4 py-2 rounded-lg text-sm font-medium transition-all active:scale-95 shadow-sm"
            >
              Hire Me
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="md:hidden border-t border-outline-variant/30 px-6 py-2 overflow-x-auto no-scrollbar">
          <div className="flex items-center justify-center gap-6 min-w-max mx-auto">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "text-[10px] font-bold uppercase tracking-widest transition-colors py-1",
                  pathname === item.path ? "text-primary border-b-2 border-primary" : "text-zinc-500"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-outline-variant"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-zinc-900">Work With Me</h2>
                    <p className="text-zinc-500 text-sm mt-1 uppercase tracking-widest font-mono font-bold">Contact Details</p>
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-zinc-400" />
                  </button>
                </div>

                <div className="space-y-4">
                  <a 
                    href={`mailto:${contactInfo.email}`} 
                    className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 transition-all hover:border-primary hover:bg-primary/5 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-zinc-100 flex items-center justify-center group-hover:border-primary/20">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">Email</p>
                      <p className="text-sm font-bold text-zinc-700">{contactInfo.email}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 transition-all hover:border-primary hover:bg-primary/5 group cursor-pointer">
                    <div className="w-10 h-10 rounded-xl bg-white border border-zinc-100 flex items-center justify-center group-hover:border-primary/20">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">Phone</p>
                      <p className="text-sm font-bold text-zinc-700">{contactInfo.phone}</p>
                    </div>
                  </div>

                  <a 
                    href={contactInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 transition-all hover:border-primary hover:bg-primary/5 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-zinc-100 flex items-center justify-center group-hover:border-primary/20">
                      <Github className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">Github</p>
                      <p className="text-sm font-bold text-zinc-700">@JaeYeongJeong</p>
                    </div>
                  </a>
                </div>

                <div className="mt-8 p-6 bg-primary/5 rounded-2xl border border-primary/10 text-center">
                  <p className="text-sm font-medium text-primary">
                    제 포트폴리오를 방문해 주셔서 감사합니다! 
                    <br />
                    좋은 인연으로 뵙기를 기대하겠습니다.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLabel(label);
    setTimeout(() => setCopiedLabel(null), 2000);
  };

  const footerLinks = [
    { label: "Github", value: "https://github.com/JaeYeongJeong" },
    { label: "Email", value: "jaey0394@gmail.com" },
    { label: "Phone", value: "010-2429-0394" },
  ];

  return (
    <footer className="bg-surface border-t border-outline-variant py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-bold text-2xl text-primary mb-2">DevJeong</span>
          <p className="text-zinc-500 text-sm font-mono">© 2026 DevJeong. Built with precision.</p>
        </div>
        
        <div className="flex gap-8 text-sm font-mono uppercase tracking-widest text-zinc-500">
          {footerLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleCopy(link.value, link.label)}
              className="relative hover:text-primary transition-colors hover:underline flex items-center gap-1 cursor-pointer"
            >
              {link.label}
              {copiedLabel === link.label && (
                <Check className="w-3 h-3 text-green-500 animate-in fade-in zoom-in duration-200" />
              )}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
