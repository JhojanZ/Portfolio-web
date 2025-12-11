interface ContactProps {
  email: string;
}

export default function Contact({ email }: ContactProps) {
  return (
    <section id="contact" className="mb-20 scroll-mt-20">
      <h2 className="mb-6 text-3xl font-bold text-black dark:text-zinc-50">Get in Touch</h2>
      <a
        href={`mailto:${email}`}
        className="inline-flex items-center gap-2 text-lg text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-white"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        {email}
      </a>
    </section>
  );
}
