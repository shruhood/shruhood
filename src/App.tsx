import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { GitHubActivity } from './components/GitHubActivity';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { ParticleBackground } from './components/ParticleBackground';
import { ProjectUniverse } from './components/ProjectUniverse';
import { TechStack } from './components/TechStack';
import { useGitHubData } from './hooks/useGitHubData';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const github = useGitHubData();

  const handleLoaderComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <div className="space-grid-bg relative min-h-screen w-full overflow-x-hidden bg-[#09090b] text-zinc-100">
      {!introDone && <LoadingScreen onComplete={handleLoaderComplete} />}

      <ParticleBackground />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection user={github.user} />
        <ProjectUniverse orgStats={github.orgStats} />
        <TechStack techStack={github.techStack} source={github.source} />
        <GitHubActivity github={github} />
      </main>

      <Footer />
    </div>
  );
}
