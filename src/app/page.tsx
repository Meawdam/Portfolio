import Image from "next/image";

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

const projectStack = ["Next.js", "TypeScript", "Go + Fiber", "MongoDB"];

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
    file: "activity_app.jpg",
    title: "Student Activities",
    alt: "HLLC student app activity listings",
    width: 869,
    height: 1883,
    sizes: "(max-width: 1023px) 32vw, 15vw",
  },
  {
    file: "home_app.jpg",
    title: "Student App Home",
    alt: "HLLC student app home screen",
    width: 869,
    height: 1883,
    sizes: "(max-width: 1023px) 32vw, 15vw",
  },
];

export default function Home() {
  return (
    <>
      <header className="relative z-20 mx-auto flex h-20 w-[min(1280px,calc(100%_-_2.5rem))] items-center justify-between">
        <a
          aria-label="Rat Lungmas portfolio home"
          className="text-xl font-bold tracking-wide text-white"
          href="#top"
        >
          SUN<span className="text-cyan-200">.</span>
        </a>
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-3 text-xs text-slate-300 sm:gap-7 sm:text-sm"
        >
          <a className="transition-colors hover:text-cyan-200" href="#about">
            About
          </a>
          <a className="transition-colors hover:text-cyan-200" href="#work">
            Work
          </a>
          <a className="transition-colors hover:text-cyan-200" href="#stack">
            Stack
          </a>
          <a
            className="inline-flex min-h-9 items-center gap-2 rounded-full border border-indigo-300/40 px-3 text-white transition-colors hover:border-cyan-200 hover:bg-cyan-200 hover:text-slate-950 sm:px-4"
            href="#contact"
          >
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main className="relative z-10" id="top">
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
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              I build thoughtful digital products, from polished interfaces
              <br className="hidden sm:block" />
              to the systems and APIs that power them.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                className="inline-flex min-h-12 items-center gap-4 rounded-full bg-gradient-to-r from-cyan-200 to-violet-300 px-5 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
                href="#work"
              >
                Explore my work <span aria-hidden="true">↓</span>
              </a>
              <a
                className="text-sm text-slate-200 transition-colors hover:text-cyan-200"
                href="mailto:meawdamxza@gmail.com"
              >
                Get in touch <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="mt-12 flex items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-slate-400 sm:gap-4">
              <span>FRONTEND</span>
              <span className="h-px w-5 bg-slate-700" />
              <span>BACKEND</span>
              <span className="h-px w-5 bg-slate-700" />
              <span>MOBILE</span>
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

          <a
            aria-label="Scroll to about section"
            className="absolute bottom-7 left-0 z-10 flex items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-slate-400"
            href="#about"
          >
            <span>SCROLL TO EXPLORE</span>
            <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section
          aria-labelledby="about-title"
          className="relative z-10 mx-auto w-[min(1120px,calc(100%_-_3rem))] border-t border-indigo-100/10 py-24 lg:py-32"
          id="about"
        >
          <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.16em] text-slate-400">
            <span className="text-cyan-200">01</span>
            <span>ABOUT ME</span>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-[1.1fr_.9fr] md:gap-16 lg:gap-24">
            <h2 className="text-4xl font-medium leading-tight tracking-[-0.06em] sm:text-5xl">
              From first sketch
              <br />
              to <span className="font-serif italic text-violet-300">final deploy.</span>
            </h2>
            <div>
              <p className="text-base leading-8 text-slate-300">
                I&apos;m <strong className="font-semibold text-white">Rat Lungmas (Sun)</strong>,
                a full stack developer who enjoys turning ideas into useful, dependable
                digital experiences. I care about the details users notice and the systems
                they never have to think about.
              </p>
              <p className="mt-5 font-mono text-sm text-cyan-100">Lost in code, found in music.</p>
              <div className="mt-7 flex items-start gap-5 border-t border-indigo-100/10 pt-5">
                <span className="w-24 shrink-0 pt-1 font-mono text-[10px] tracking-[0.14em] text-cyan-200">
                  EDUCATION
                </span>
                <div className="grid gap-1">
                  <strong className="text-base font-medium text-white">Computer Engineering</strong>
                  <span className="whitespace-nowrap text-sm text-slate-300">
                    Mae Fah Luang University
                  </span>
                </div>
              </div>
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

        <section className="relative z-10 bg-slate-950/60 py-8 sm:py-10" id="work">
          <div className="mx-auto w-[min(1280px,calc(100%_-_1.5rem))]">
            <div className="mb-6 grid gap-3 border-b border-indigo-100/10 pb-5 sm:grid-cols-[auto_1fr_auto] sm:items-end sm:gap-6">
              <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-slate-400">
                <span className="text-cyan-200">02</span>
                <span>SELECTED WORK</span>
              </div>
              <h2 className="text-3xl font-medium leading-tight tracking-[-0.06em] sm:text-4xl">
                Building things that <span className="font-serif italic text-violet-300">matter.</span>
              </h2>
            </div>

            <article className="grid gap-7 overflow-hidden rounded-xl border border-indigo-200/15 bg-gradient-to-br from-space-900 to-slate-950/95 p-4 shadow-[0_24px_100px_#00000044] sm:p-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-8 lg:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] text-slate-400">
                  <span>HLLC · HOW TO LIVE AND LEARN</span>
                  <span>MAY — JULY 2026</span>
                </div>
                <h3 className="mt-4 text-2xl font-medium leading-tight tracking-[-0.05em] sm:text-3xl">
                  HLLC Student Engagement Platform
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  I joined the team as a Full Stack Developer to build an activity platform
                  for incoming first-year students in 2026.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-indigo-100/10 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-200">
                    Full Stack Developer
                  </span>
                  <span className="rounded-full border border-indigo-100/10 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-200">
                    First developer role
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-indigo-100/10 bg-slate-950/70 p-3">
                    <h4 className="font-mono text-xs text-cyan-200">Admin Console</h4>
                    <p className="mt-1.5 text-xs leading-5 text-slate-300">
                      Shared backend and selected frontend features.
                    </p>
                  </div>
                  <div className="rounded-lg border border-indigo-100/10 bg-slate-950/70 p-3">
                    <h4 className="font-mono text-xs text-cyan-200">Student Web</h4>
                    <p className="mt-1.5 text-xs leading-5 text-slate-300">
                      Complete student-facing frontend.
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-5 text-slate-400">
                  One Go/Fiber backend serves both experiences.
                </p>

                <div className="mt-4 border-t border-indigo-100/10 pt-4">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-slate-400">
                    HLLC TECH STACK
                  </span>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {projectStack.map((technology) => (
                      <li
                        className="rounded-full border border-indigo-200/20 bg-slate-900 px-2.5 py-1 text-[11px] text-slate-100"
                        key={technology}
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[11px] text-slate-500">
                    Private organization project · Source code is not public
                  </p>
                </div>
              </div>

              <div className="grid items-center gap-3">
                <figure className="min-w-0">
                  <div className="mx-auto max-w-[620px] px-2">
                    <div className="overflow-hidden rounded-t-lg border-[5px] border-b-0 border-slate-500 bg-slate-800 p-1.5">
                      <div className="overflow-hidden rounded-sm bg-black">
                        <Image
                          alt={adminImage.alt}
                          className="block h-auto w-full"
                          height={adminImage.height}
                          sizes={adminImage.sizes}
                          src={assetPath(`/image/hllc/${adminImage.file}`)}
                          width={adminImage.width}
                        />
                      </div>
                    </div>
                    <div className="relative mx-auto h-2 w-[108%] rounded-b-md bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500">
                      <div className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 rounded-b bg-slate-500/80" />
                    </div>
                    <div className="mx-auto h-1 w-[84%] rounded-b-full bg-slate-500/80" />
                  </div>
                  <figcaption className="mt-2 text-center font-mono text-[10px] text-slate-400">
                    Admin Console · MacBook preview
                  </figcaption>
                </figure>

                <div className="mx-auto flex w-[min(100%,32rem)] items-start justify-center gap-5">
                  {appImages.map((image) => (
                    <figure className="w-[min(42%,8.5rem)]" key={image.file}>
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
                      <figcaption className="mt-2 text-center font-mono text-[9px] leading-4 text-slate-400">
                        {image.title}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section
          aria-labelledby="stack-title"
          className="relative z-10 mx-auto w-[min(1120px,calc(100%_-_3rem))] py-24 lg:py-32"
          id="stack"
        >
          <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.16em] text-slate-400">
            <span className="text-cyan-200">03</span>
            <span>TECH STACK</span>
          </div>
          <div className="mb-10 mt-9 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
            <h2 className="text-4xl font-medium leading-tight tracking-[-0.06em] sm:text-5xl">
              The tools behind
              <br />
              <span className="font-serif italic text-violet-300">what I build.</span>
            </h2>
            <p className="max-w-md text-sm leading-7 text-slate-300 sm:text-base">
              Technologies I work with across frontend, backend, mobile development,
              databases, and tooling.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
            {techCategories.map((category, index) => (
              <section
                className={index === 0 ? "border-t border-indigo-100/15 pt-5 md:col-span-2" : "border-t border-indigo-100/15 pt-5"}
                key={category.name}
              >
                <div className="mb-4 flex items-baseline justify-between">
                  <h3 className="text-lg font-medium text-white">{category.name}</h3>
                  <span className="font-mono text-[10px] text-slate-500">
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {category.skills.map((skill) => (
                    <div
                      className="flex min-h-16 items-center gap-3 rounded-lg border border-indigo-100/10 bg-space-900/80 px-3 py-3 transition-colors hover:border-violet-300/40 hover:bg-indigo-950/60"
                      key={skill.name}
                    >
                      <Image
                        alt=""
                        aria-hidden="true"
                        className="size-9 shrink-0 object-contain"
                        height={36}
                        src={`https://skillicons.dev/icons?i=${skill.icon}&theme=dark`}
                        unoptimized
                        width={36}
                      />
                      <span className="text-xs text-slate-200 sm:text-sm">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="contact-title"
          className="relative z-10 mx-auto grid w-[min(1120px,calc(100%_-_3rem))] gap-8 overflow-hidden rounded-2xl border border-indigo-200/15 bg-[radial-gradient(ellipse_at_86%_12%,#40346b88,transparent_38%),radial-gradient(ellipse_at_15%_100%,#153b5c77,transparent_42%),#0b1224] p-7 sm:p-10 md:grid-cols-[.5fr_1.5fr] md:p-16"
          id="contact"
        >
          <div className="flex items-center gap-4 self-start font-mono text-[11px] tracking-[0.16em] text-slate-400">
            <span className="text-cyan-200">04</span>
            <span>GET IN TOUCH</span>
          </div>
          <div>
            <p className="mb-5 text-sm text-slate-300 sm:text-base">
              Have an idea, a project, or just want to say hi?
            </p>
            <h2
              className="text-4xl font-medium leading-tight tracking-[-0.06em] sm:text-6xl lg:text-7xl"
              id="contact-title"
            >
              Let&apos;s build
              <br />
              <span className="font-serif italic text-cyan-200">something good.</span>
            </h2>
            <a
              className="mt-8 inline-flex items-center gap-4 border-b border-indigo-200/50 pb-2 text-sm text-slate-100 transition-colors hover:border-cyan-200 hover:text-cyan-100 sm:text-base"
              href="mailto:meawdamxza@gmail.com"
            >
              meawdamxza@gmail.com <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="relative z-10 mx-auto mt-8 flex min-h-20 w-[min(1120px,calc(100%_-_3rem))] flex-wrap items-center justify-between gap-3 border-t border-indigo-100/10 py-5">
        <a
          aria-label="Rat Lungmas portfolio home"
          className="text-lg font-bold tracking-wide text-white"
          href="#top"
        >
          SUN<span className="text-cyan-200">.</span>
        </a>
        <p className="text-xs text-slate-500">
          Designed and built by Rat Lungmas (Sun) · {new Date().getFullYear()}
        </p>
        <a
          className="text-xs text-slate-400 transition-colors hover:text-cyan-200"
          href="#top"
        >
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}
