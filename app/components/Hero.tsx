interface HeroProps {
  cvLink: string;
}

export default function Hero({ cvLink }: HeroProps) {
  return (
    <section className="mb-20 text-center sm:text-left">
      <h1 className="mb-4 text-4xl font-bold tracking-tight text-black dark:text-zinc-50 sm:text-5xl">
        Hello, I&apos;m Felipe Sanchez :D
      </h1>
      <p className="mb-8 text-xl text-zinc-600 dark:text-zinc-400">
        Software and Graphics Enthusiast
      </p>
      <div className="flex flex-col gap-4 sm:flex-row">
        <a
          href="#about"
          className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 px-6 font-medium text-black transition-colors hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
        >
          About Me
        </a>
        <a
          href={cvLink}
          className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          Download CV
        </a>
      </div>
    </section>
  );
}
