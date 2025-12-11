const projects = [
  {
    title: "Rain World Modding",
    description: "Mods y contribuciones para Rain World",
    link: "#PROJECT_LINK_1",
  },
  {
    title: "Compilador",
    description: "Proyecto de compilador personal",
    link: "#PROJECT_LINK_2",
  },
  // TODO: Agregar más proyectos
];

export default function Projects() {
  return (
    <section id="projects" className="mb-20 scroll-mt-20">
      <h2 className="mb-6 text-3xl font-bold text-black dark:text-zinc-50">Projects</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.link}
            className="group rounded-lg border border-zinc-200 p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
          >
            <h3 className="mb-2 text-xl font-semibold text-black group-hover:text-zinc-600 dark:text-zinc-50 dark:group-hover:text-zinc-300">
              {project.title}
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">{project.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
