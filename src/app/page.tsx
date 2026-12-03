const projects = [
  {
    number: "01",
    category: "WEB DESIGN · 2025",
    name: "โปรเจกต์ของฉัน",
    description: "ใส่คำอธิบายสั้น ๆ ว่าโปรเจกต์นี้ช่วยแก้ปัญหาอะไร และคุณมีส่วนร่วมอย่างไร",
    className: "projectCardMint",
    visual: "projectVisualMint",
    visualTitle: "สร้างไอเดียให้เป็นจริง",
    visualCaption: "A thoughtful digital experience",
  },
  {
    number: "02",
    category: "DEVELOPMENT · 2025",
    name: "เว็บแอปพลิเคชัน",
    description: "เล่าถึงเทคโนโลยีที่ใช้และสิ่งที่ได้เรียนรู้จากการลงมือทำโปรเจกต์นี้",
    className: "projectCardLilac",
    visual: "projectVisualLilac",
    visualTitle: "ทำให้ทุกอย่างง่ายขึ้น",
    visualCaption: "Designed for everyday use",
  },
  {
    number: "03",
    category: "CREATIVE PROJECT · 2024",
    name: "ผลงานชิ้นพิเศษ",
    description: "เพิ่มผลงานที่ภูมิใจ พร้อมลิงก์ไปยังเว็บไซต์หรือ source code ของโปรเจกต์",
    className: "projectCardPeach",
    visual: "projectVisualPeach",
    visualTitle: "รายละเอียดที่แตกต่าง",
    visualCaption: "A small detail, a big difference",
  },
];

const skills = ["Next.js", "React", "TypeScript", "JavaScript", "HTML & CSS", "Git"];

export default function Home() {
  return (
    <>
      <header className="siteHeader">
        <a aria-label="กลับไปด้านบน" className="wordmark" href="#top">
          portfolio<span>.</span>
        </a>
        <nav aria-label="เมนูหลัก" className="mainNav">
          <a href="#about">เกี่ยวกับ</a>
          <a href="#work">ผลงาน</a>
          <a className="navContact" href="#contact">
            ติดต่อ <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main id="top">
        <section aria-labelledby="hero-title" className="hero sectionWrap">
          <div className="heroCopy">
            <p className="eyebrow">
              <span className="statusDot" />
              ยินดีที่ได้รู้จักครับ
            </p>
            <h1 id="hero-title">
              สวัสดีครับ
              <br />
              ผม<span className="accentText">ชื่อของคุณ</span>
            </h1>
            <p className="heroDescription">
              นักพัฒนาเว็บไซต์ที่ใส่ใจทั้งการออกแบบและรายละเอียด
              <br className="desktopBreak" />
              ชอบเปลี่ยนไอเดียให้กลายเป็นประสบการณ์ดิจิทัลที่ใช้งานได้จริง
            </p>
            <div className="heroActions">
              <a className="button buttonPrimary" href="#work">
                ดูผลงาน <span aria-hidden="true">↓</span>
              </a>
              <a className="textLink" href="#contact">
                มาคุยกัน <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="heroMeta">
              <span>FRONT-END DEVELOPER</span>
              <span className="metaDivider" />
              <span>BASED IN THAILAND</span>
            </div>
          </div>

          <div aria-label="ภาพประกอบนามธรรม" className="heroArtwork">
            <div className="artworkGrid" />
            <div className="orbit orbitOne" />
            <div className="orbit orbitTwo" />
            <div className="artworkCenter">
              <span>MAKE</span>
              <span className="centerAmpersand">&</span>
              <span>MATTER</span>
            </div>
            <div className="floatingNote noteTop">
              <span className="noteIcon">✳</span>
              <span>Curious by nature</span>
            </div>
            <div className="floatingNote noteBottom">
              <span className="noteDot" />
              <span>Always learning</span>
            </div>
            <span aria-hidden="true" className="artworkStar">
              ✳
            </span>
          </div>

          <a aria-label="เลื่อนลงไปอ่านเกี่ยวกับฉัน" className="scrollCue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section aria-labelledby="about-title" className="aboutSection sectionWrap" id="about">
          <div className="sectionLabel">
            <span>01</span>
            <span>ABOUT ME</span>
          </div>
          <div className="aboutContent">
            <h2 id="about-title">
              ผมเชื่อว่าเว็บที่ดี
              <br />
              ควรทั้ง <span className="serifAccent">สวยงาม</span> และใช้งานได้ดี
            </h2>
            <div className="aboutDetails">
              <p>
                ผมคือ <strong>ชื่อของคุณ</strong> นักพัฒนาเว็บไซต์ที่สนุกกับการเรียนรู้สิ่งใหม่ ๆ
                และใส่ใจในการสร้างประสบการณ์ที่เรียบง่าย ใช้งานสะดวก และมีเอกลักษณ์
                พื้นที่นี้จะเล่าเรื่องราว ทักษะ และผลงานที่ผมตั้งใจทำ
              </p>
              <div className="skillList" aria-label="ทักษะด้านการพัฒนาเว็บไซต์">
                {skills.map((skill) => (
                  <span className="skillTag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="work-title" className="workSection" id="work">
          <div className="sectionWrap">
            <div className="workHeading">
              <div>
                <div className="sectionLabel">
                  <span>02</span>
                  <span>SELECTED WORK</span>
                </div>
                <h2 id="work-title">
                  งานที่ผม<span className="serifAccent">ตั้งใจทำ</span>
                </h2>
              </div>
              <p>บางส่วนจากสิ่งที่ได้ลองคิด ออกแบบ และลงมือสร้าง</p>
            </div>
            <div className="projectGrid">
              {projects.map((project) => (
                <article className={`projectCard ${project.className}`} key={project.number}>
                  <div className={`projectVisual ${project.visual}`}>
                    <span className="visualIndex">{project.number} / 03</span>
                    <div className="visualWindow">
                      <div className="windowDots">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="visualContent">
                        <span className="visualOverline">A PROJECT BY YOUR NAME</span>
                        <span className="visualHeading">{project.visualTitle}</span>
                        <span className="visualCaption">{project.visualCaption}</span>
                        <span aria-hidden="true" className="visualArrow">
                          ↗
                        </span>
                      </div>
                    </div>
                    <span aria-hidden="true" className="visualDecoration">
                      {project.number === "01" ? "✳" : project.number === "02" ? "◌" : "✦"}
                    </span>
                  </div>
                  <div className="projectInfo">
                    <div>
                      <span className="projectCategory">{project.category}</span>
                      <h3>{project.name}</h3>
                    </div>
                    <span aria-hidden="true" className="projectArrow">
                      ↗
                    </span>
                    <p>{project.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="projectNote">
              รายละเอียดและภาพด้านบนเป็นตัวอย่าง — อย่าลืมเปลี่ยนเป็นผลงานจริงของคุณก่อนเผยแพร่
            </p>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contactSection sectionWrap" id="contact">
          <div className="sectionLabel">
            <span>03</span>
            <span>GET IN TOUCH</span>
          </div>
          <div className="contactContent">
            <p className="contactIntro">มีไอเดียหรือโอกาสดี ๆ ไหมครับ</p>
            <h2 id="contact-title">
              มาทำอะไร
              <br />
              <span className="serifAccent">ดี ๆ ด้วยกัน</span>
            </h2>
            <a className="contactEmail" href="mailto:your.email@example.com">
              your.email@example.com <span aria-hidden="true">↗</span>
            </a>
            <p className="contactNote">
              เปลี่ยนอีเมลนี้และเพิ่มลิงก์โซเชียลของคุณใน <code>src/app/page.tsx</code>
            </p>
          </div>
        </section>
      </main>

      <footer className="siteFooter sectionWrap">
        <a aria-label="กลับไปด้านบน" className="wordmark" href="#top">
          portfolio<span>.</span>
        </a>
        <p>ออกแบบและสร้างด้วยความตั้งใจ · {new Date().getFullYear()}</p>
        <a className="backToTop" href="#top">
          กลับขึ้นด้านบน <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}
