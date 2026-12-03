import Image from "next/image";
import BackToTopButton from "../components/BackToTopButton";

const codeSnippets = [
  `const developer = {
  name: "Rat Lungmas",
  alias: "Sun",
  role: "Full Stack Developer",
};`,
  `async function build(product) {
  const idea = await understand(product);
  return create(idea, {
    detail: "thoughtful",
    quality: "reliable",
  });
}`,
  `export default function
  DigitalExperience() {
    return (
      <Build
        withPurpose
        fromFrontendToBackend
      />
    );
}`,
  `// Always learning
const toolkit = [
  "TypeScript",
  "React",
  "Node.js",
];`,
];

const codeAnimations = [
  "animate-code-flow",
  "animate-code-flow-slow [animation-delay:-8s]",
  "animate-code-flow-medium [animation-delay:-16s]",
  "animate-code-flow-long [animation-delay:-23s]",
];

const codeColors = [
  "text-cyan-100/[0.08]",
  "text-violet-100/[0.07]",
  "text-sky-100/[0.06]",
  "text-indigo-100/[0.07]",
];

const assetPath = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

type StackTechnology = {
  name: string;
  icon: string;
};

const hllcStack: StackTechnology[] = [
  { name: "Next.js", icon: "nextjs" },
  { name: "TypeScript", icon: "ts" },
  { name: "Go + Fiber", icon: "go" },
  { name: "MongoDB", icon: "mongodb" },
];

const practiceStack = [
  {
    category: "Containerization",
    technologies: [
      { name: "Docker", icon: "docker" },
      { name: "Docker Compose", icon: "docker" },
    ],
  },
  {
    category: "Runtime",
    technologies: [{ name: "Node.js", icon: "nodejs" }],
  },
  {
    category: "Database",
    technologies: [{ name: "MySQL", icon: "mysql" }],
  },
];

function TechnologyBadges({
  technologies,
  plain = false,
}: {
  technologies: StackTechnology[];
  plain?: boolean;
}) {
  return (
    <ul className={`flex flex-wrap ${plain ? "gap-x-4 gap-y-2" : "gap-1.5"}`}>
      {technologies.map((technology) => (
        <li
          className={
            plain
              ? "inline-flex items-center gap-1.5 text-xs text-slate-200"
              : "inline-flex items-center gap-1.5 rounded-full border border-indigo-200/20 bg-slate-900 px-2.5 py-1 text-[11px] text-slate-100"
          }
          key={technology.name}
        >
          <Image
            alt=""
            aria-hidden="true"
            className="size-4 object-contain"
            height={16}
            src={`https://skillicons.dev/icons?i=${technology.icon}&theme=dark`}
            unoptimized
            width={16}
          />
          {technology.name}
        </li>
      ))}
    </ul>
  );
}

const techCategories = [
  {
    name: "Frontend",
    skills: [
      { name: "JavaScript", icon: "js" },
      { name: "TypeScript", icon: "ts" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Vite", icon: "vite" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express" },
      { name: "Go + Fiber", icon: "go" },
    ],
  },
  {
    name: "Databases",
    skills: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "MySQL", icon: "mysql" },
    ],
  },
  {
    name: "Mobile",
    skills: [
      { name: "Dart", icon: "dart" },
      { name: "Flutter", icon: "flutter" },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "postman" },
      { name: "Docker", icon: "docker" },
    ],
  },
];

const adminImage = {
  file: "admin_console.png",
  title: "Admin Console",
  alt: "HLLC admin console dashboard",
  width: 1865,
  height: 857,
  sizes: "(max-width: 1023px) 100vw, 55vw",
};

const appImages = [
  {
    file: "home_app.jpg",
    alt: "HLLC student app home screen",
    width: 869,
    height: 1883,
    sizes: "(max-width: 1023px) 32vw, 15vw",
  },
  {
    file: "activity_app.jpg",
    alt: "HLLC student app activity listings",
    width: 869,
    height: 1883,
    sizes: "(max-width: 1023px) 32vw, 15vw",
  },
];

export default function Home() {
  return (
    <>
      <header
        className="relative z-20 mx-auto flex h-20 w-[min(1280px,calc(100%_-_2.5rem))] items-center justify-between"
        id="top"
      >
        <a
          aria-label="Rat Lungmas portfolio home"
          className="text-xl font-bold tracking-wide text-white"
          href="#top"
        >
          Portfolio<span className="text-cyan-200">.</span>
        </a>
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-2 text-[10px] text-slate-300 sm:gap-6 sm:text-sm"
        >
          <a className="transition-colors hover:text-cyan-200" href="#about">
            About
          </a>
          <a className="transition-colors hover:text-cyan-200" href="#experience">
            Experience
          </a>
          <a className="transition-colors hover:text-cyan-200" href="#practice">
            Practice
          </a>
          <a className="transition-colors hover:text-cyan-200" href="#stack">
            Stack
          </a>
          <a
            className="inline-flex min-h-9 items-center gap-2 rounded-full border border-indigo-300/40 px-3 text-white transition-colors hover:border-cyan-200 hover:bg-cyan-200 hover:text-slate-950 sm:px-4"
            href="#contact"
          >
            Contact <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main className="relative z-10">
        <section
          aria-labelledby="hero-title"
          className="relative isolate mx-auto grid min-h-[calc(100svh_-_5rem)] w-[min(1180px,calc(100%_-_3rem))] grid-cols-1 items-center gap-12 overflow-hidden pb-20 pt-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:pb-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 grid grid-cols-3 gap-6 overflow-hidden opacity-80 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_82%,transparent)] md:grid-cols-4 md:gap-12"
          >
            {codeSnippets.map((snippet, index) => (
              <div className={`relative overflow-hidden ${codeColors[index]}`} key={snippet}>
                <div className={`absolute left-0 top-[-35%] w-full ${codeAnimations[index]} motion-reduce:animate-none`}>
                  <pre className="min-h-[270px] whitespace-pre-wrap break-words font-mono text-[clamp(9px,1vw,12px)] leading-[2.2]">
                    {snippet}
                  </pre>
                  <pre className="min-h-[270px] whitespace-pre-wrap break-words font-mono text-[clamp(9px,1vw,12px)] leading-[2.2]">
                    {snippet}
                  </pre>
                </div>
              </div>
            ))}
          </div>

          <div className="relative z-10 pt-5">
            <p className="mb-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-slate-300">
              <span className="size-2 rounded-full bg-cyan-200 shadow-[0_0_16px_#92e8ff]" />
              FULL STACK DEVELOPER <span className="text-violet-300">/</span> THAILAND
            </p>
            <h1
              className="text-5xl font-medium leading-[1.08] tracking-[-0.075em] sm:text-6xl lg:text-7xl xl:text-8xl"
              id="hero-title"
            >
              Hi, I&apos;m
              <br />
              <span className="bg-gradient-to-r from-cyan-200 via-slate-100 to-violet-300 bg-clip-text text-transparent">
                Rat Lungmas{" "}
                <span className="text-[0.55em] tracking-tight text-slate-300">(Sun)</span>
              </span>
            </h1>
            <p aria-label="Full Stack Developer" className="mt-5 h-9 overflow-hidden sm:h-10">
              <span className="inline-block w-0 max-w-full animate-type-delete overflow-hidden whitespace-nowrap border-r-2 border-cyan-200 pr-1 font-mono text-lg tracking-tight text-slate-200 sm:text-2xl motion-reduce:w-[20ch] motion-reduce:animate-none motion-reduce:border-r-0">
                Full Stack Developer
              </span>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                className="inline-flex min-h-12 items-center gap-4 rounded-full bg-gradient-to-r from-cyan-200 to-violet-300 px-5 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
                href="#experience"
              >
                Explore my experience <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="relative z-10 mx-auto grid aspect-square w-[min(100%,29rem)] place-items-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_45%,#26345d,transparent_43%),radial-gradient(circle_at_76%_75%,#342451,transparent_38%),#080c19] shadow-[0_30px_100px_#101b3b55]"
          >
            <div className="absolute inset-0 bg-[linear-gradient(#a9bdff22_1px,transparent_1px),linear-gradient(90deg,#a9bdff22_1px,transparent_1px)] bg-[length:37px_37px] [mask-image:radial-gradient(circle,black,transparent_76%)]" />
            <div className="absolute size-[69%] rotate-[38deg] scale-x-[0.66] rounded-full border border-cyan-100/35" />
            <div className="absolute size-[69%] -rotate-[38deg] scale-x-[0.66] rounded-full border border-violet-200/30" />
            <div className="relative z-10 flex size-[43%] flex-col items-center justify-center rounded-full bg-gradient-to-br from-cyan-200 to-violet-300 font-mono text-base leading-tight tracking-[0.12em] text-slate-950 shadow-[0_20px_55px_#00000077,0_0_50px_#88cfff38] sm:text-xl">
              <span>IDEA</span>
              <span className="font-serif text-3xl leading-none">&amp;</span>
              <span>IMPACT</span>
            </div>
            <div className="absolute right-[2%] top-[19%] flex items-center gap-2 rounded-full border border-indigo-200/30 bg-slate-900/80 px-3 py-2 text-[10px] text-slate-100 shadow-lg backdrop-blur">
              <span className="text-cyan-200">✳</span>
              <span>Curious by nature</span>
            </div>
            <div className="absolute bottom-[18%] left-0 flex items-center gap-2 rounded-full border border-indigo-200/30 bg-slate-900/80 px-3 py-2 text-[10px] text-slate-100 shadow-lg backdrop-blur">
              <span className="size-1.5 rounded-full bg-cyan-200 shadow-[0_0_12px_#92e8ff]" />
              <span>Always learning</span>
            </div>
            <span className="absolute left-[18%] top-[28%] text-xl text-violet-200">✳</span>
          </div>
        </section>

        <section
          aria-label="About Me"
          className="relative z-10 mx-auto w-[min(1120px,calc(100%_-_3rem))] border-t border-indigo-100/10 py-24 lg:py-32"
          id="about"
        >
          <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.16em] text-slate-400">
            <span className="text-cyan-200">01</span>
            <span>ABOUT ME</span>
          </div>
          <div className="mt-10 grid items-center gap-8 md:grid-cols-[.9fr_1.1fr] md:gap-16 lg:gap-20">
            <div
              aria-hidden="true"
              className="relative mx-auto grid aspect-square w-[min(100%,18rem)] place-items-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_45%,#26345d,transparent_43%),radial-gradient(circle_at_76%_75%,#342451,transparent_38%),#080c19] shadow-[0_30px_100px_#101b3b55]"
            >
              <div className="absolute inset-0 bg-[linear-gradient(#a9bdff22_1px,transparent_1px),linear-gradient(90deg,#a9bdff22_1px,transparent_1px)] bg-[length:30px_30px] [mask-image:radial-gradient(circle,black,transparent_76%)]" />
              <div className="absolute size-[69%] rotate-[38deg] scale-x-[0.66] rounded-full border border-cyan-100/35" />
              <div className="absolute size-[69%] -rotate-[38deg] scale-x-[0.66] rounded-full border border-violet-200/30" />
              <div className="relative z-10 flex size-[43%] flex-col items-center justify-center rounded-full bg-gradient-to-br from-cyan-200 to-violet-300 font-mono text-sm leading-tight tracking-[0.12em] text-slate-950 shadow-[0_20px_55px_#00000077,0_0_50px_#88cfff38] sm:text-base">
                <span>IDEA</span>
                <span className="font-serif text-2xl leading-none">&amp;</span>
                <span>IMPACT</span>
              </div>
              <span className="absolute right-[5%] top-[20%] text-lg text-cyan-200">✳</span>
              <span className="absolute bottom-[18%] left-[12%] size-2 rounded-full bg-violet-200 shadow-[0_0_14px_#c4b5fd]" />
            </div>
            <div className="max-w-3xl">
              <p className="text-lg leading-8 text-slate-300 sm:text-xl">
                I&apos;m a Computer Engineering student at Mae Fah Luang University, where I
                began my studies in 2024. I&apos;m especially interested in full-stack
                development.
              </p>
              <div className="mt-7 flex flex-wrap gap-6 text-sm">
                <a
                  className="text-cyan-200 transition-colors hover:text-white"
                  href="https://github.com/Meawdam"
                  rel="noreferrer"
                  target="_blank"
                >
                  GitHub profile <span aria-hidden="true" className="text-violet-300">↗</span>
                </a>
                <a
                  className="text-cyan-200 transition-colors hover:text-white"
                  href="mailto:meawdamxza@gmail.com"
                >
                  Email me <span aria-hidden="true" className="text-violet-300">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="relative z-10 bg-slate-950/60 py-8 sm:py-10" id="experience">
          <div className="mx-auto w-[min(1120px,calc(100%_-_3rem))]">
            <div className="mb-6 flex items-center gap-3 border-b border-indigo-100/10 pb-5 font-mono text-[10px] tracking-[0.16em] text-slate-400">
              <span className="text-cyan-200">02</span>
              <span>EXPERIENCE</span>
            </div>

            <article className="grid gap-7 overflow-hidden rounded-xl border border-indigo-200/15 bg-gradient-to-br from-space-900 to-slate-950/95 p-4 shadow-[0_24px_100px_#00000044] sm:p-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-8 lg:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] text-slate-400">
                  <span>HLLC: HOW TO LIVE AND LEARN ON CAMPUS 2026</span>
                  <span>MAY — JULY 2026</span>
                </div>
                <h3 className="mt-4 text-2xl font-medium leading-tight tracking-[-0.05em] sm:text-3xl">
                  Student Engagement Platform
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  I joined the team as a Full Stack Developer to build an activity platform
                  for incoming first-year students in 2026.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-cyan-200/40 bg-cyan-300/10 px-3 py-1.5 text-xs font-medium text-cyan-100">
                    Full Stack Developer
                  </span>
                  <span className="rounded-full border border-violet-300/40 bg-violet-300/10 px-3 py-1.5 text-xs font-medium text-violet-100">
                    First developer role
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-indigo-100/10 bg-slate-950/70 p-3">
                    <h4 className="font-mono text-xs text-cyan-200">Admin Console</h4>
                    <p className="mt-1.5 text-xs leading-5 text-slate-300">
                      Developed parts of the frontend and more focusing of the backend
                      used by both the student and admin experiences.
                    </p>
                  </div>
                  <div className="rounded-lg border border-indigo-100/10 bg-slate-950/70 p-3">
                    <h4 className="font-mono text-xs text-cyan-200">Student Web</h4>
                    <p className="mt-1.5 text-xs leading-5 text-slate-300">
                      Recreated the app&apos;s UI for the web and implemented access controls
                      for selected content.
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-indigo-100/10 pt-4">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-slate-400">
                    TECH STACK
                  </span>
                  <div className="mt-2">
                    <TechnologyBadges technologies={hllcStack} />
                  </div>
                  <p className="mt-3 text-[11px] text-slate-500">
                    Private organization project · Source code is not public
                  </p>
                </div>
              </div>

              <div className="grid items-center gap-3">
                <figure className="min-w-0">
                  <div className="mx-auto max-w-[560px] px-2">
                    <div className="relative overflow-hidden rounded-t-xl border-x-[5px] border-t-[5px] border-slate-600 bg-slate-900 p-1.5 shadow-[0_12px_35px_#00000066]">
                      <span className="absolute left-1/2 top-1 size-[3px] -translate-x-1/2 rounded-full bg-slate-500" />
                      <Image
                        alt={adminImage.alt}
                        className="block h-auto w-full"
                        height={adminImage.height}
                        sizes={adminImage.sizes}
                        src={assetPath(`/image/hllc/${adminImage.file}`)}
                        width={adminImage.width}
                      />
                    </div>
                    <div className="relative mx-auto h-3 w-[103%] [clip-path:polygon(0_0,100%_0,96%_100%,4%_100%)] bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500">
                      <div className="absolute left-1/2 top-0 h-1 w-20 -translate-x-1/2 rounded-b bg-slate-600/50" />
                    </div>
                    <div className="mx-auto h-[2px] w-[80%] rounded-b-full bg-slate-600/80" />
                  </div>
                  <figcaption className="mt-2 text-center font-mono text-[10px] text-slate-400">
                    Admin Console
                  </figcaption>
                </figure>

                <figure className="grid gap-2">
                  <div className="mx-auto flex w-[min(100%,32rem)] items-start justify-center gap-5">
                    {appImages.map((image) => (
                      <div className="w-[min(42%,7.5rem)]" key={image.file}>
                        <div className="rounded-[1.35rem] border-[4px] border-slate-500 bg-slate-950 p-1 shadow-[0_12px_30px_#00000066]">
                          <div className="relative overflow-hidden rounded-[1rem] bg-black">
                            <Image
                              alt={image.alt}
                              className="block h-auto w-full"
                              height={image.height}
                              sizes={image.sizes}
                              src={assetPath(`/image/hllc/${image.file}`)}
                              width={image.width}
                            />
                            <span className="absolute left-1/2 top-1.5 h-1.5 w-7 -translate-x-1/2 rounded-full bg-slate-950" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <figcaption className="text-center font-mono text-[10px] text-slate-400">
                    Application Preview
                  </figcaption>
                </figure>
              </div>
            </article>
          </div>
        </section>

        <section
          aria-labelledby="practice-title"
          className="relative z-10 mx-auto w-[min(1120px,calc(100%_-_3rem))] py-16 sm:py-20"
          id="practice"
        >
          <div className="mb-6 flex items-center gap-3 border-b border-indigo-100/10 pb-5 font-mono text-[10px] tracking-[0.16em] text-slate-400">
            <span className="text-cyan-200">03</span>
            <span>PRACTICE</span>
          </div>
          <article className="grid items-center gap-6 rounded-xl border border-indigo-200/15 bg-gradient-to-br from-space-900 to-slate-950/95 p-5 shadow-[0_24px_100px_#00000033] sm:grid-cols-[1fr_auto] sm:p-7">
            <div>
              <h2
                className="text-2xl font-medium tracking-[-0.05em] text-white sm:text-3xl"
                id="practice-title"
              >
                Docker Basics Practice
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                A small Node.js server packaged with Docker Compose, alongside a separate
                MySQL service to practice running multi-container applications.
              </p>
              <div className="mt-4 flex max-w-2xl flex-wrap items-center gap-x-6 gap-y-3">
                {practiceStack.map((group) => (
                  <div
                    aria-label={group.category}
                    className="max-w-full"
                    key={group.category}
                    role="group"
                  >
                    <TechnologyBadges technologies={group.technologies} plain />
                  </div>
                ))}
              </div>
              <a
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cyan-200 transition-colors hover:text-white"
                href="https://github.com/Meawdam/Docker"
                rel="noreferrer"
                target="_blank"
              >
                View on GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div
              aria-hidden="true"
              className="flex size-28 items-center justify-center rounded-2xl border border-cyan-200/20 bg-cyan-300/5 sm:size-36"
            >
              <Image
                alt=""
                className="size-20 object-contain sm:size-24"
                height={96}
                src="https://skillicons.dev/icons?i=docker&theme=dark"
                unoptimized
                width={96}
              />
            </div>
          </article>
        </section>

        <section
          aria-label="Tech Stack"
          className="relative z-10 mx-auto w-[min(1120px,calc(100%_-_3rem))] py-20 lg:py-24"
          id="stack"
        >
          <div className="mb-6 flex items-center gap-4 font-mono text-[11px] tracking-[0.16em] text-slate-400">
            <span className="text-cyan-200">04</span>
            <span>TECH STACK</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {techCategories.map((category, index) => (
              <article
                className={`group relative overflow-hidden rounded-2xl border border-indigo-100/10 bg-gradient-to-br from-space-900/95 to-slate-950/90 p-5 shadow-[0_16px_50px_#00000022] transition-colors hover:border-cyan-200/25 ${
                  index === 0 ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
                key={category.name}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-16 size-40 rounded-full bg-cyan-200/[0.04] blur-3xl transition-colors group-hover:bg-violet-300/[0.08]"
                />
                <div className="relative">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-cyan-200">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-lg font-medium text-white">{category.name}</h3>
                    </div>
                  </div>
                  <ul
                    className={`grid gap-2 ${
                      index === 0 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"
                    }`}
                  >
                    {category.skills.map((skill) => (
                      <li
                        className="flex min-h-14 items-center gap-2 rounded-xl border border-indigo-100/10 bg-slate-950/55 px-3 py-2 transition-colors hover:border-violet-300/35 hover:bg-indigo-950/50"
                        key={skill.name}
                      >
                        <Image
                          alt=""
                          aria-hidden="true"
                          className="size-8 shrink-0 object-contain"
                          height={32}
                          src={`https://skillicons.dev/icons?i=${skill.icon}&theme=dark`}
                          unoptimized
                          width={32}
                        />
                        <span className="text-xs text-slate-200 sm:text-sm">{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="contact-title"
          className="relative z-10 mx-auto grid w-[min(1120px,calc(100%_-_3rem))] gap-8 border-t border-indigo-100/10 py-16 sm:py-20 md:grid-cols-[.8fr_1.2fr] md:items-center"
          id="contact"
        >
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-slate-400">
              <span className="text-cyan-200">05</span>
              <span>CONTACT</span>
            </div>
            <h2
              className="mt-5 text-4xl font-medium leading-tight tracking-[-0.06em] text-white sm:text-5xl"
              id="contact-title"
            >
              Contact
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
              For opportunities, collaborations, or questions, reach out by email or GitHub.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            <a
              className="group flex items-center justify-between gap-3 border-b border-indigo-100/15 pb-4 transition-colors hover:border-cyan-200/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-200"
              href="mailto:meawdamxza@gmail.com"
            >
              <span className="min-w-0">
                <span className="block font-mono text-[10px] tracking-[0.12em] text-slate-400">
                  EMAIL
                </span>
                <span className="mt-1 block break-all text-sm text-slate-100">
                  meawdamxza@gmail.com
                </span>
              </span>
              <span
                aria-hidden="true"
                className="text-lg text-cyan-200 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>
            <a
              className="group flex items-center justify-between gap-3 border-b border-indigo-100/15 pb-4 transition-colors hover:border-violet-300/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300"
              href="https://github.com/Meawdam"
              rel="noreferrer"
              target="_blank"
            >
              <span className="min-w-0">
                <span className="block font-mono text-[10px] tracking-[0.12em] text-slate-400">
                  GITHUB
                </span>
                <span className="mt-1 block break-all text-sm text-slate-100">
                  github.com/Meawdam
                </span>
              </span>
              <span
                aria-hidden="true"
                className="text-lg text-violet-200 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>
          </div>
        </section>
      </main>

      <footer className="relative z-10 mx-auto mt-8 flex min-h-20 w-[min(1120px,calc(100%_-_3rem))] items-center justify-center border-t border-indigo-100/10 py-5 text-center">
        <p className="text-center text-xs text-slate-500">
          Designed and built by Rat Lungmas · {new Date().getFullYear()}
        </p>
      </footer>
      <BackToTopButton />
    </>
  );
}
