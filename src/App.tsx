import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header, Footer } from "./components/Layout";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Chat from "./pages/Chat";
import Guestbook from "./pages/Guestbook";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-background selection:bg-primary/20 selection:text-primary">
        <Header />
        <main className="flex-1 pt-24 md:pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/board" element={<Guestbook />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
