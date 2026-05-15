import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Info, Rocket, Terminal, CheckCircle2, PlayCircle, Link as LinkIcon, Cpu, Languages, ArrowRight, ShieldCheck, Database, Zap, Smartphone, Globe } from "lucide-react";
import { cn } from "@/src/lib/utils";

const projects = [
  {
    id: "time-capsule",
    title: "타임캡슐 보이스",
    type: "TEAM PROJECT (4인)",
    date: "2026.04",
    description: "자신의 목소리를 학습시켜 개인화된 TTS 모델을 생성하고, STT, LLM과 연동시켜 대화형 음성 AI 시스템을 구현한 프로젝트입니다.",
    tags: ["STT", "TTS", "LLM", "Colab", "Python"],
    concept: [
      "자신의 목소리를 학습시켜 개인화된 TTS모델을 생성",
      "STT, LLM과 연동시켜 대화형 음성 AI 시스템을 구현"
    ],
    troubleshoot: [
      {
        title: "중국어 응답 생성 문제",
        icon: Languages,
        color: "text-red-500",
        challenge: "특정 컨텍스트에서 예기치 않게 중국어 한자가 출력되는 현상이 발생했습니다.",
        solution: "STT, LLM 단계에서 정규표현식 기반의 한자 필터링을 적용하고, 한국어 토큰 효율이 좋은 모델로 변경했습니다.",
        note: "* 모델 튜닝을 통해 근본적인 언어 드리프트 현상을 줄였습니다."
      },
      {
        title: "OOM (Out of Memory) 문제",
        icon: Cpu,
        color: "text-amber-500",
        challenge: "가장 많은 메모리를 사용하는 LLM 모델 구동 시 VRAM 부족으로 인한 크래시가 빈번했습니다.",
        solution: "LLM 가중치에 4-bit 양자화를 적용하여 메모리 사용량을 약 1/4(75%) 수준으로 절감했습니다.",
        note: "* 양자화로 인한 정밀도 하락은 System Prompt 구체화를 통해 보완했습니다."
      }
    ],
    links: [
      { label: "소개 영상", url: "https://drive.google.com/file/d/1ZZcxW0X8DNi1wqsY7G9oIw28S4HqQlnB/view?usp=drive_link", icon: PlayCircle },
      { label: "GitHub", url: "https://github.com/JaeYeongJeong/bitmate_Teamproject_STT_TTS", icon: LinkIcon }
    ],
    image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=2070&auto=format&fit=crop",
    icon: Info
  },
  {
    id: "roarun",
    title: "로아런",
    type: "PERSONAL PROJECT",
    date: "2025.03 ~ 2025.08",
    description: "게임사 공식 API를 사용해 데이터를 연동하고 게임 스케쥴을 효율적으로 관리해주는 모바일 어플리케이션입니다.",
    tags: ["TypeScript", "ReactNative", "Express", "AWS EC2", "Docker"],
    concept: [
      "게임사 공식 API를 사용해 데이터 연동",
      "게임 스케쥴을 관리해주는 모바일 어플리케이션"
    ],
    troubleshoot: [
      {
        title: "프록시 서버 구현",
        icon: ShieldCheck,
        color: "text-blue-500",
        challenge: "클라이언트가 직접 외부 API 서버에 요청을 보낼 경우 보안 취약점 및 데이터 가공의 어려움이 있었습니다.",
        solution: "중간 프록시 서버를 구성하여 모든 요청에 대한 유효성 검사를 수행하고, 필요한 응답만 가공하여 전달하도록 설계했습니다.",
        note: "* API 키 노출 방지 및 트래픽 제어 효과를 얻었습니다."
      },
      {
        title: "로컬 저장소 활용",
        icon: Database,
        color: "text-green-500",
        challenge: "사용자 편의를 위해 로그인 없이 서비스를 이용 가능하게 하면서도 빠른 데이터 접근이 필요했습니다.",
        solution: "DB 대신 AsyncStorage를 활용해 환경 설정 및 스케줄 데이터를 로컬에 저장하여 초기 로딩 속도를 최적화했습니다.",
        note: "* 네트워크 의존성을 줄여 오프라인에서도 핵심 기능을 제공합니다."
      }
    ],
    links: [
      { label: "GitHub", url: "https://github.com/JaeYeongJeong/loarun", icon: LinkIcon },
      { label: "앱스토어", url: "https://apps.apple.com/kr/app/%EB%A1%9C%EC%95%84%EB%9F%B0/id6747413336", icon: Smartphone }
    ],
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop",
    icon: Rocket
  },
  {
    id: "blog",
    title: "Blog Website",
    type: "PERSONAL PROJECT",
    date: "2024.07 ~ 2024.12",
    description: "이미지를 포함한 포스트를 자유롭게 게시할 수 있는 웹사이트로, 캐싱과 HTTPS 환경 구축을 통해 성능과 보안을 강화했습니다.",
    tags: ["JavaScript", "React", "Express", "MongoDB", "AWS"],
    concept: [
      "이미지를 포함한 포스트를 게시할 수 있는 웹사이트",
      "S3와 CloudFront를 연동한 이미지 서빙 최적화"
    ],
    troubleshoot: [
      {
        title: "DB 접근 최소화를 위한 캐시 도입",
        icon: Zap,
        color: "text-yellow-500",
        challenge: "잦은 게시글 조회 요청으로 인해 DB 부하가 증가하고 응답 대기 시간이 길어지는 문제가 있었습니다.",
        solution: "NodeCache를 활용해 캐시 우선 탐색 로직을 구현하고, 캐시 미스 시에만 DB 쿼리를 수행하도록 개선했습니다.",
        note: "* API 응답 속도 약 38.5% 개선 및 DB 비용 절감 효과를 달성했습니다."
      },
      {
        title: "HTTPS 기반 인프라 구축",
        icon: ShieldCheck,
        color: "text-emerald-500",
        challenge: "보안이 강화된 통신 환경을 구축하기 위해 SSL 설정 및 AWS 네트워크 구성에 대한 실전 경험이 필요했습니다.",
        solution: "EC2와 로드밸런서(ALB)를 연동하고 타겟 그룹을 구성하여 HTTPS 기반의 안정적인 API 서버를 구축했습니다.",
        note: "* AWS 네트워크 및 보안 정책(Security Group, VPC 등) 구성 능력을 확보했습니다."
      }
    ],
    links: [
      { label: "GitHub(Front)", url: "https://github.com/JaeYeongJeong", icon: LinkIcon },
      { label: "GitHub(Backend)", url: "https://github.com/JaeYeongJeong/j-jandy.com-backend", icon: LinkIcon }
    ],
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2070&auto=format&fit=crop",
    icon: Terminal
  }
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-96px)] md:min-h-[calc(100vh-64px)]">
      {/* Sidebar Navigator */}
      <aside className="w-full lg:w-72 bg-surface-container-low border-r border-outline-variant p-6 lg:sticky lg:top-16 lg:h-[calc(100vh-64px)]">
        <div className="mb-10">
          <h3 className="text-xl font-bold mb-1">Project Navigator</h3>
          <p className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Project works</p>
        </div>
        
        <nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 no-scrollbar">
          {projects.map((proj) => (
            <button
              key={proj.id}
              onClick={() => typeof proj.description !== 'undefined' && setActiveProject(proj as any)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap lg:whitespace-normal text-left",
                activeProject.id === proj.id 
                  ? "bg-surface shadow-sm border border-outline-variant text-primary ring-1 ring-primary/10" 
                  : "text-zinc-500 hover:bg-surface-container-high"
              )}
            >
              {proj.icon ? <proj.icon className="w-5 h-5 shrink-0" /> : <Info className="w-5 h-5 shrink-0" />}
              <span className="font-bold">{proj.title}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Detail Area */}
      <main className="flex-1 p-6 md:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Project Header */}
            <header className="mb-16">
              <div className="flex items-center gap-2 mb-6">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-mono text-xs font-bold uppercase tracking-widest">
                  {activeProject.type}
                </span>
                <span className="text-zinc-400 font-mono text-xs font-bold">{activeProject.date}</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-900 mb-8">
                {activeProject.title}
              </h1>
              <p className="text-lg md:text-xl text-zinc-500 leading-relaxed max-w-3xl mb-10">
                {activeProject.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {activeProject.tags?.map(tag => (
                  <span key={tag} className="px-4 py-1.5 bg-surface-container-high text-zinc-600 rounded-full font-mono text-xs font-bold">
                    {tag}
                  </span>
                ))}
              </div>
            </header>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
              {/* Service Concept */}
              <div className="bg-surface p-8 rounded-3xl border border-outline-variant shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-primary/5 rounded-xl text-primary">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold">Service Concept</h3>
                </div>
                <ul className="space-y-6">
                  {activeProject.concept?.map((item, idx) => (
                    <li key={idx} className="flex gap-4">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <p className="text-zinc-600 font-medium leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Project Image/Visual Card */}
              <div className="relative overflow-hidden rounded-3xl h-full min-h-[350px] shadow-2xl">
                <img 
                  src={activeProject.image} 
                  alt={activeProject.title} 
                  className="absolute inset-0 w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 flex flex-wrap gap-6">
                  {activeProject.links?.map((link, idx) => (
                    <a 
                      key={idx} 
                      href={link.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center gap-2 text-white font-mono text-xs font-bold hover:underline"
                    >
                      {link.icon ? <link.icon className="w-5 h-5" /> : <LinkIcon className="w-5 h-5" />}
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Troubleshooting Cards */}
              {activeProject.troubleshoot?.map((item, idx) => (
                <div key={idx} className="bg-surface p-8 rounded-3xl border border-outline-variant shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-full">
                  <div className="flex items-center gap-4 mb-8">
                    <div className={cn("p-3 bg-zinc-50 rounded-xl", item.color)}>
                      <item.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold">{item.title}</h3>
                  </div>
                  <div className="space-y-8">
                    <div>
                      <p className="font-mono text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">CHALLENGE</p>
                      <p className="text-zinc-600 font-medium leading-relaxed">{item.challenge}</p>
                    </div>
                    <div className="bg-surface-container-low p-6 rounded-2xl border-l-4 border-primary">
                      <p className="font-mono text-xs font-bold text-primary uppercase tracking-wider mb-2">SOLUTION</p>
                      <p className="text-zinc-700 font-bold leading-relaxed">{item.solution}</p>
                    </div>
                    <p className="text-sm italic text-zinc-400 leading-relaxed font-medium">
                      {item.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Footer */}
            <footer className="border-t border-outline-variant pt-12 pb-24">
              <div 
                onClick={() => {
                  const currentIndex = projects.findIndex(p => p.id === activeProject.id);
                  const nextProject = projects[(currentIndex + 1) % projects.length];
                  setActiveProject(nextProject as any);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex justify-between items-center group cursor-pointer hover:opacity-80 transition-opacity"
              >
                <div>
                  <h4 className="text-zinc-400 font-bold text-sm uppercase tracking-widest mb-2">Next Project</h4>
                  <p className="text-2xl font-bold text-primary">
                    {projects[(projects.findIndex(p => p.id === activeProject.id) + 1) % projects.length].title}
                  </p>
                </div>
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                  <ArrowRight className="w-6 h-6" />
                </div>
              </div>
            </footer>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
