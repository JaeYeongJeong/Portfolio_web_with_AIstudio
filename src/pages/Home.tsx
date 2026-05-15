import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Rocket, FileText, Smartphone, Database, Cloud, Phone, Mail, Github, GraduationCap, Award } from "lucide-react";
import { cn } from "@/src/lib/utils";

const SectionHeader = ({ title, subtitle, badge }: { title: string; subtitle: string; badge?: string }) => (
  <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
    <div>
      {badge && (
        <span className="inline-block font-mono text-xs font-bold text-primary tracking-widest uppercase mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 mb-2">{title}</h2>
      <p className="text-zinc-500 max-w-xl">{subtitle}</p>
    </div>
  </div>
);

const SkillCard = ({ icon: Icon, title, skills }: { icon: any; title: string, skills: string[] }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-surface p-8 rounded-2xl border border-outline-variant shadow-sm hover:shadow-md transition-all"
  >
    <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center text-primary mb-6">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {skills.map(skill => {
        const badgeName = skill.replace(/\s+/g, '-');
        return (
          <img 
            key={skill} 
            src={`https://img.shields.io/badge/${badgeName}-005ab3?style=for-the-badge&logo=${badgeName.toLowerCase()}&logoColor=white`} 
            alt={skill}
            className="h-7"
          />
        );
      })}
    </div>
  </motion.div>
);

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-24">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-16 mb-32">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-primary font-mono text-xs font-bold uppercase tracking-widest mb-6">
            Developer Portfolio
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-zinc-900 leading-[1.1] mb-6">
            안녕하세요.<br />신입 개발자 <span className="text-primary"><br />정재영</span>입니다.
          </h1>
          <p className="text-lg md:text-xl text-zinc-500 leading-relaxed max-w-2xl mb-10">
            누구나 쉽게 사용할 수 있는 서비스를 만드는 것을 지향합니다. 
            사용자 경험을 최우선으로 생각하며, 견고하고 확장 가능한 코드를 작성하기 위해 노력합니다.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/projects" className="bg-primary hover:bg-primary-container text-on-primary px-8 py-4 rounded-xl font-mono text-sm font-bold flex items-center gap-3 transition-all active:scale-95 shadow-lg shadow-primary/20">
              <Rocket className="w-5 h-5" />
              VIEW PROJECTS
            </Link>
            <a 
              href="https://www.figma.com/design/m9w4rdeQ325cuBvTwR203s/Resume?node-id=0-1&p=f&t=mticJjZdWbfauiZi-0" 
              target="_blank" 
              rel="noreferrer"
              className="bg-surface border border-outline text-zinc-700 hover:bg-surface-container-low px-8 py-4 rounded-xl font-mono text-sm font-bold flex items-center gap-3 transition-all active:scale-95"
            >
              <FileText className="w-5 h-5" />
              RESUME
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 w-full aspect-square md:aspect-auto md:h-[550px] relative rounded-3xl overflow-hidden shadow-2xl"
        >
          <img 
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop" 
            alt="Developer Workspace" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </motion.div>
      </section>

      {/* Skills Section */}
      <section className="mb-32">
        <SectionHeader 
          title="Technical Skills" 
          subtitle="현대적인 서비스 개발을 위한 전문 기술 스택입니다." 
          badge="Precision & Logic"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <SkillCard 
            icon={Smartphone} 
            title="Frontend" 
            skills={["JavaScript", "TypeScript", "React", "ReactNative", "TailwindCSS"]} 
          />
          <SkillCard 
            icon={Database} 
            title="Backend" 
            skills={["Python", "Express", "Node.js", "MongoDB", "PostgreSQL"]} 
          />
          <SkillCard 
            icon={Cloud} 
            title="Cloud & Ops" 
            skills={["AWS", "Docker", "Git", "GitHub Actions", "Vercel"]} 
          />
        </div>
      </section>

      {/* Info Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 pb-24">
        {/* Contact info */}
        <div>
          <h2 className="text-3xl font-bold mb-12">Contact Information</h2>
          <div className="space-y-10">
            {[
              { icon: Phone, label: "PHONE", value: "010-2429-0394" },
              { icon: Mail, label: "EMAIL", value: "jaey0394@gmail.com" },
              { icon: Github, label: "GITHUB", value: "github.com/JaeYeongJeong", link: "https://github.com/JaeYeongJeong" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-sm shadow-primary/30">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-xs font-bold text-zinc-400 mb-1">{item.label}</p>
                  {item.link ? (
                    <a href={item.link} target="_blank" rel="noreferrer" className="text-xl font-bold text-primary hover:underline">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-xl font-bold text-zinc-900">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Cervs */}
        <div className="space-y-16">
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-primary" />
              Education
            </h3>
            <div className="relative pl-8 border-l-2 border-primary/20 space-y-12">
              <div className="relative">
                <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-primary ring-4 ring-background" />
                <p className="font-mono text-xs font-bold text-primary mb-1">2024.02</p>
                <p className="text-lg font-bold text-zinc-900">전북대학교 컴퓨터공학부 학사 졸업</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-zinc-200 ring-4 ring-background" />
                <p className="font-mono text-xs font-bold text-primary mb-1">2026.07</p>
                <p className="text-lg font-bold text-zinc-900">EST 인공지능 AI 캠프 수료</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Award className="w-6 h-6 text-primary" />
              Certification
            </h3>
            <div className="p-8 bg-surface-container-high rounded-2xl border border-outline-variant">
              <p className="font-mono text-xs font-bold text-primary mb-1">2023.07</p>
              <p className="text-lg font-bold text-zinc-900">정보처리기사 (Engineer Information Processing)</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
