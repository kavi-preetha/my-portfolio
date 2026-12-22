import { useEffect, useState } from "react";
import "./App.css";

const menuItems = [
  { id: "home", name: "Home" },
  { id: "about", name: "About" },
  { id: "skills", name: "Skills" },
  { id: "projects", name: "Projects" },
  { id: "experience", name: "Experience" },
  { id: "education", name: "Education" },
  { id: "certificates", name: "Certificates" },
  { id: "contact", name: "Contact" },
];

const skillGroups = [
  {
    title: "Programming",
    skills: ["Python", "Java", "C", "JavaScript"],
  },
  {
    title: "Data & Database",
    skills: ["SQL", "MySQL", "Data Analysis", "Data Cleaning"],
  },
  {
    title: "Tools & Technologies",
    skills: ["Excel", "Power BI", "VS Code", "GitHub"],
  },
];

function App() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
  const sections = menuItems
    .map((item) => document.getElementById(item.id))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visibleSection) {
        setActive(visibleSection.target.id);
      }
    },
    {
      rootMargin: "-25% 0px -55% 0px",
      threshold: [0, 0.1, 0.25, 0.5, 0.75],
    }
  );

  sections.forEach((section) => observer.observe(section));

  return () => observer.disconnect();
}, []);

  const goToSection = (id) => {
  setActive(id);
  setMenuOpen(false);

  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
  });
};

  return (
    <>
    <div className="ambient-bg">
      <span className="orb orb-one"></span>
      <span className="orb orb-two"></span>
      <span className="wire wire-one"></span>
      <span className="wire wire-two"></span>
      <span className="wire wire-three"></span>
      <span className="glow glow-one"></span>
      <span className="glow glow-two"></span>
    </div>


    <div className="portfolio">
      {/* NAVIGATION */}
<nav className="navbar">

  {/* Mobile Hamburger Button */}
  <button
    className="mobile-menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Toggle navigation menu"
    aria-expanded={menuOpen}
  >
    {menuOpen ? "✕" : "☰"}
  </button>

  <div className={`nav-links ${menuOpen ? "mobile-open" : ""}`}>
    {menuItems.map((item) => (
      <button
        key={item.id}
        className={active === item.id ? "nav-link active" : "nav-link"}
        onClick={() => goToSection(item.id)}
      >
        {item.name}
      </button>
    ))}
  </div>

</nav>

      {/* HOME */}
      <section id="home" className="hero section">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>
          <p className="hello">Hello, I'm</p>

          <h1>
            Kavipreetha M
          </h1>

          <p className="hero-description">
            Passionate in technology, data and problem-solving.
            I enjoy transforming innovative ideas into pratical digital solutions through technology, creativity, and continuous learning.
            Exploring intelligent systems, building real-world applications, and creating meaningful use experience.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => goToSection("projects")}
            >
              Explore My Work ↗
            </button>

            <button
              className="secondary-btn"
              onClick={() => goToSection("contact")}
            >
              Contact Me
            </button>
          </div>

          <div className="social-links">
            <a href="https://github.com/kavi-preetha">
              GitHub ↗
            </a>
            <a  href="https://www.linkedin.com/in/kavipreetha-m13"n>
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="photo-area">
          <div className="photo-placeholder">
            <span>YOUR PHOTO</span>
            <p>I'll add my photo later</p>
          </div>
        </div>

        <div className="scroll-text">SCROLL TO EXPLORE ↓</div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section content-section">
        <p className="section-number">01 / ABOUT</p>
        <h2 className="section-title">About Me</h2>

        <div className="about-card">
          <div className="about-highlight">
            <span className="mint-dot"></span>
            
          </div>

          <p>
            I'm Kavipreetha M, an enthusiastic Artificial Intelligence and Data Science undergraduate with a strong passion for technology, data, and problem-solving.
           
            I have a keen interest in Artificial Intelligence, Machine Learning, Computer Vision, and Web Development. I enjoy exploring new technologies and transforming ideas into practical applications through hands-on learning and project development.
          </p>
           
          <p>
            Throughout my academic journey, I've gained practical experience working with Python-based applications, deep learning models, image processing, and web technologies. I've also worked on projects involving surgical video analysis and intelligent web applications, which helped me strengthen my technical and problem-solving skills.
          </p>
          <p>  
            I believe in continuous learning, experimenting with new ideas, and improving myself with every opportunity. I'm excited to begin my professional journey, take on new challenges, and contribute to innovative technology-driven solutions.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section content-section">
        <p className="section-number">02 / WHAT I KNOW</p>
        <h2 className="section-title">My Skills</h2>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section content-section">
        <p className="section-number">03 / MY WORK</p>
        <h2 className="section-title">Featured Projects</h2>

        <div className="project-card">
          <div className="project-top">
            <span className="project-label"></span>
            <span className="project-year"> Working on </span>
          </div>

          <h3>ORACLE-SURG – Visionary Intelligence for Next-Generation Robotic Procedures</h3>

          <p>
            - Developed a computer vision-based surgical monitoring application to analyze surgical videos using deep learning techniques.
          </p>
          <p>
            - Implemented a U-Net-based model for surgical instrument segmentation and Protected Region of Interest (ROI) identification.
          </p>
          <p>
            - Integrated video frame processing, annotation, and mask generation for surgical scene analysis and dataset preparation.
          </p>
          <p>
            - Built a Flask-based web interface to visualize segmentation results, monitor model performance, and explore instrument movement tracking for surgical risk assessment.
          </p>

          <div className="project-tags">
            <span>Python</span>
            <span>U-Net</span>
            <span>OpenCV</span>
            <span>Deep Learning</span>
            <span>Computer Vision</span>
          </div>

          

  <div className="project-links">
    <a
      href="YOUR_GITHUB_LINK"
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub ↗
    </a>

    <a
      href="YOUR_LIVE_DEMO_LINK"
      target="_blank"
      rel="noopener noreferrer"
    >
      Live Demo ↗
    </a>
  </div>

        </div>

        <div className="project-card coming-card">
          <div className="project-top">
            <span className="project-label"></span>
            <span className="project-year">Sep 2026</span>
          </div>

          <h3>VeriTrace-AI: An Evidence-Grounded AI Framework for Claim-Level News Verification</h3>
          <p>
            - Developed an AI-powered web application to analyse news articles and identify potential misinformation and fake news.
          </p>
          <p>
            - Implemented text input and screenshot upload features for submitting news content for verification.
          </p>
          <p>
            - Utilized AI and NLP concepts to analyse content, identify factual claims, and assess information credibility.
          </p>
          <p>
            - Designed an interactive verification interface to display claim-level results, supporting evidence, and potential misinformation.
          </p>
          
          <div className="project-tags">
            <span>React.js</span>
            <span>Artificial Intelligence (AI)</span>
            <span>Natural Language Processing (NLP)</span>
            <span>Python</span>
             <span>EasyOCR</span>
          </div>
           <div className="project-links">
    <a
      href="YOUR_GITHUB_LINK"
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub ↗
    </a>

    <a
      href="YOUR_LIVE_DEMO_LINK"
      target="_blank"
      rel="noopener noreferrer"
    >
      Live Demo ↗
    </a>
  </div>
  </div>

          <div className="project-card coming-card">
          <div className="project-top">
            <span className="project-label"></span>
            <span className="project-year">Aug 2026</span>
          </div>

          <h3>METRISCAN AI – AI-Powered Smart Commodity Inspection & Compliance System</h3>
          <p>
            - Developed an AI-powered web application to inspect packaged commodity labels and identify potential Legal Metrology compliance violations.
          </p>
          <p>
            - Integrated EasyOCR and OpenCV for text extraction, image processing, and detection of key product details such as MRP, net quantity, manufacturer details, and expiry date.
          </p>
          <p>
            - Implemented automated rule-based compliance verification based on the Legal Metrology (Packaged Commodities) Rules.
          </p>
          <p>
            - Built separate Consumer and Inspector dashboards with violation reporting, unique Report IDs, report tracking, and verification management.
          </p>
         
          <div className="project-tags">
            <span>Python</span>
            <span>OpenCV</span>
            <span>EasyOCR</span>
            <span></span>
          </div>
             <div className="project-links">
    <a
      href="YOUR_GITHUB_LINK"
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub ↗
    </a>

    <a
      href="YOUR_LIVE_DEMO_LINK"
      target="_blank"
      rel="noopener noreferrer"
    >
      Live Demo ↗
    </a>
  </div>
   </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section content-section">
        <p className="section-number">04 / MY JOURNEY</p>
        <h2 className="section-title">Experience</h2>

        <div className="timeline">
          <div className="timeline-item">
            <span className="timeline-dot"></span>
            <span className="project-year">Aug 2025 - Sep 2025</span>
            <div>
              <span className="project-label">Full Stack Web Development Intern</span>
              <h3>CODTECH IT Solutions Private Limited</h3>
              <p className="muted">Virtual Internship </p>
              <p>
                - Successfully completed a 6-week virtual internship program in Full Stack Web Development.
              </p>
              <p>
                - Gained practical exposure to web development concepts and application development.
              </p>
              <p> 
                - Explored the fundamentals of building web-based applications.
              </p>
              <p>
                - Strengthened technical knowledge, problem-solving abilities, and independent learning skills.
              </p>
            </div>
          </div>
        </div>
        <div className="timeline">
          <div className="timeline-item">
            <span className="timeline-dot"></span>
            <span className="project-year"> Feb 2025</span>
            <div>
              <span className="project-label">Web Development Intern</span>
              <h3>Cloudlogic Technology Pvt. Ltd.</h3>
              <p className="muted">Offline </p>
              <p>
                - Completed an offline internship focused on the fundamentals of Web Development.
              </p>
              <p>
                - Gained exposure to essential web development concepts and technologies.
              </p>
              <p> 
                - Developed an understanding of web application development through hands-on learning.
              </p>
              <p>
                - Improved technical knowledge, curiosity, and adaptability towards new technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section content-section">
        <p className="section-number">05 / ACADEMIC BACKGROUND</p>
        <h2 className="section-title">Education</h2>

        <div className="education-card">
          <span className="project-label">UNDERGRADUATE</span>
          <h3> B.Tech</h3>
          <p className="mint-text">Artificial Intelligence and Data Science</p>
          <p className="muted">IFET College of Engineering</p>
          <p className="muted">Final Year Student</p>
        </div>
      </section>

      {/* CERTIFICATES */}
<section id="certificates" className="section content-section">
  <p className="section-number">06 / ACHIEVEMENTS</p>
  <h2 className="section-title">Certificates</h2>

  <div className="certificate-grid">

    <div className="certificate-card">
      <img
        src="/Images/wipro-certificate.jpeg"
        alt="CODTECH Internship Certificate"
      />
      <div className="certificate-info">
        <h3>Java Full Stack</h3>
        <span>Wipro TalentNext · July - Oct 2026</span>
      </div>
    </div>

    <div className="certificate-card">
      <img
        src="/Images/ibm-certificate.jpeg"
        alt="CODTECH Internship Certificate"
      />
      <div className="certificate-info">
        <h3>Artificial Intelligence</h3>
        <span>IBM · Feb 2026</span>
      </div>
    </div>

    <div className="certificate-card">
      <img
        src="/Images/infosys-certificate.jpeg"
        alt="Cloudlogic Internship Certificate"
      />
      <div className="certificate-info">
        <h3>Generative AI for All</h3>
        <span>Ifosys springboard · Jan 2026</span>
      </div>
    </div>
    <div className="certificate-card">
      <img
        src="/Images/cisco-certificate.jpeg"
        alt="CODTECH Internship Certificate"
      />
      <div className="certificate-info">
        <h3>Python Essentials</h3>
        <span>Cisco · July 2025</span>
      </div>
      
    </div>


  </div>
</section>

      {/* CONTACT */}
      <section id="contact" className="section contact-section">
        <p className="section-number">07 / GET IN TOUCH</p>
        <h2>
          Let's build something
          <br />
          <span>meaningful.</span>
        </h2>

        <p className="contact-description">
          I'm open to learning opportunities, internships,
          collaborations, and connecting with people in
          technology.
        </p>

        <div className="contact-buttons">
          <a href="kavipreetha13m@gmail.com" className="primary-btn">
            Email Me
          </a>
          <a
            href="www.linkedin.com/in/kavipreetha-m13"
            target="_blank"
            rel="noreferrer"
            className="secondary-btn"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/kavi-preetha"
            target="_blank"
            rel="noreferrer"
            className="secondary-btn"
          >
            GitHub
          </a>
        </div>

        <p className="footer-text">
          Designed & Built with care · © 2026 Kavipreetha
        </p>
      </section>
    </div>
  </>  
  );
}

export default App;
// Testing Vercel automatic deployment