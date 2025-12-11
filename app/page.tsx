import {
  Header,
  Hero,
  About,
  Skills,
  Education,
  Projects,
  Contact,
  Links,
} from "./components";

// TODO: Reemplazar con tus datos reales
const config = {
  cv: "#CV_LINK",
  github: "https://github.com/JhojanZ",
  github2: "https://github.com/SkqRW",
  linkedin: "https://linkedin.com/",
  email: "j.f.sanchez1011@gmail.com",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <Header />
      <main className="mx-auto max-w-4xl px-6 py-16 sm:px-8 lg:px-12">
        <Hero cvLink={config.cv} />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Contact email={config.email} />
        <Links
          github={config.github}
          github2={config.github2}
          linkedin={config.linkedin}
          email={config.email}
        />
      </main>
    </div>
  );
}
