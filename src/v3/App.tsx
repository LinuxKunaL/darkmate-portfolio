import NavRail from "./components/NavRail";
import ProfileCard from "./components/ProfileCard";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Works from "./components/Works";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import ThemeToggle from "./components/ThemeToggle";
import useTheme from "./hooks/useTheme";

function AppV3() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`w-full ${theme === "dark" ? "dark" : ""}`}>
      <div className="min-h-screen w-full bg-[#efefee] text-neutral-900 dark:bg-[#050506] dark:text-white">
        {/* Static grid background (visible in dark theme) */}
        <div className="animated-bg hidden dark:block" />
        <div className="noise-overlay" />

        <ThemeToggle theme={theme} onToggle={toggleTheme} />

        <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-start lg:py-10">
          <aside className="w-full self-start lg:sticky lg:top-6 lg:w-auto lg:shrink-0">
            <div className="flex items-center gap-4 xl:gap-5">
              <NavRail />
              <div className="w-full lg:w-[360px] xl:w-[380px]">
                <ProfileCard />
              </div>
            </div>
          </aside>

          <main className="flex min-w-0 flex-1 flex-col gap-6">
            <Hero />
            <Skills />
            <Services />
            <Works />
            <Experience />
            <Contact />
          </main>
        </div>
      </div>
    </div>
  );
}

export default AppV3;
