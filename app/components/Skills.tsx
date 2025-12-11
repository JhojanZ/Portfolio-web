const skills = ["React", "TypeScript/JavaScript", "C#", "C++", "Git", "SQL", "MongoDB", "Linux"];

export default function Skills() {
  return (
    <section id="skills" className="mb-20 scroll-mt-20">
      <h2 className="mb-6 text-3xl font-bold text-black dark:text-zinc-50">Skills</h2>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-zinc-200 px-4 py-2 text-sm font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
