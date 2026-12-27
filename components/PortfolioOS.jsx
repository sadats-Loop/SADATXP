"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft, ArrowUpRight, Check, ChevronDown, ChevronRight, Clock, Code2, Compass, Download, ExternalLink, Facebook, FileText, FolderOpen, Github, Globe2, HardDrive, HelpCircle, Info, Instagram, Lightbulb, Linkedin, LogOut, Mail, Maximize2, Minus, Monitor, Moon, NotebookPen, Power, RefreshCw, Send, ShieldCheck, Sparkles, Target, Terminal, UserRound, Volume2, VolumeX, Wifi, Workflow, X
} from "lucide-react";
import { applications, fieldNotes, gtmPillars, profile, projects, skillGroups } from "@/data/portfolio";

const iconMap = {
  about: UserRound, engineering: Code2, gtm: Workflow, projects: FolderOpen,
  terminal: Terminal, notes: NotebookPen, resume: FileText, contact: Mail
};

const BOOT_SEEN_STORAGE_KEY = "sadat-xp-boot-seen-v1";
const BOOT_DURATION_MS = 3000;

const WINDOW_DEFAULTS = {
  about: { width: 650, height: 465, x: 120, y: 54 },
  engineering: { width: 720, height: 520, x: 150, y: 62 },
  gtm: { width: 710, height: 500, x: 165, y: 70 },
  projects: { width: 760, height: 540, x: 135, y: 45 },
  terminal: { width: 620, height: 430, x: 185, y: 80 },
  notes: { width: 680, height: 490, x: 150, y: 70 },
  resume: { width: 640, height: 470, x: 175, y: 75 },
  contact: { width: 590, height: 430, x: 205, y: 85 }
};

const desktopLabels = {
  about: "About Me", engineering: "Engineering Lab", gtm: "GTM Systems",
  projects: "My Projects", terminal: "Command Prompt", notes: "Field Notes",
  resume: "My Resume", contact: "Contact Me"
};

function AppIcon({ id, size = 22 }) {
  const Icon = iconMap[id] || Monitor;
  return <Icon size={size} strokeWidth={1.8} />;
}

function WindowsMark({ small = false }) {
  return <span className={`windows-mark${small ? " windows-mark-small" : ""}`} aria-hidden="true"><i/><i/><i/><i/></span>;
}

function useDhakaClock() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(new Intl.DateTimeFormat("en-BD", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Dhaka" }).format(now));
      setDate(new Intl.DateTimeFormat("en-BD", { day: "2-digit", month: "short", timeZone: "Asia/Dhaka" }).format(now));
    };
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, []);
  return { time, date };
}

function BootScreen({ onSkip }) {
  return (
    <section className="system-screen boot-screen" aria-label="Sadat XP starting">
      <div className="boot-content">
        <div className="boot-logo-lockup">
          <WindowsMark />
          <div className="boot-logo-copy"><strong>Sadat<span>XP</span></strong><small>PERSONAL DEVELOPER PORTFOLIO</small></div>
        </div>
        <div className="boot-progress" role="progressbar" aria-label="Starting Sadat XP" aria-valuemin={0} aria-valuemax={100} aria-valuetext="Loading">
          <span />
        </div>
        <div className="boot-status">Starting Sadat XP</div>
        <button type="button" className="boot-skip" onClick={onSkip}>Skip startup</button>
      </div>
      <div className="boot-footer"><span>For the best experience, use a modern browser</span><strong>Portfolio</strong></div>
    </section>
  );
}

function WelcomeScreen() {
  return (
    <section className="system-screen welcome-screen" aria-label="Welcome to Sadat XP">
      <div className="welcome-top-band" />
      <div className="welcome-message">welcome</div>
      <div className="welcome-bottom-band" />
      <span className="welcome-caption">Sadat XP · Personal Developer Workspace</span>
    </section>
  );
}

function LoginScreen({ onLogin, onRestart }) {
  return (
    <section className="system-screen login-screen" aria-label="Log in to Sadat XP">
      <div className="login-topbar"><span>Sadat<span className="login-xp">XP</span></span><span className="login-top-note">A personal developer workspace</span></div>
      <div className="login-main">
        <div className="login-brand-panel">
          <div className="login-brand-lockup"><WindowsMark/><div><strong>Sadat<span>XP</span></strong><em>Full-Stack Developer</em></div></div>
          <p>To begin, click on Sadat Shafin to log in.</p>
        </div>
        <div className="login-account-panel">
          <button type="button" className="login-account" onClick={onLogin} aria-label={`Log in as ${profile.name}`}>
            <span className="login-avatar">{profile.photo ? <img src={profile.photo} alt=""/> : <UserRound size={39}/>}</span>
            <span className="login-account-copy"><strong>{profile.name}</strong><small>{profile.title}</small><small className="login-account-location">{profile.location}</small></span>
            <ChevronRight size={20} className="login-account-arrow"/>
          </button>
          <p className="login-hint">Click once to enter your workspace.</p>
        </div>
      </div>
      <div className="login-footer">
        <button type="button" className="login-restart" onClick={onRestart}><RefreshCw size={17}/><span>Restart Sadat XP</span></button>
        <p>After you log on, the workspace is yours to explore.<br/>Every detail is designed around engineering and ideas.</p>
      </div>
    </section>
  );
}

function ShutdownScreen({ onRestart }) {
  return <section className="system-screen shutdown-screen"><div className="shutdown-card"><WindowsMark/><h1>Sadat XP</h1><p>Your workspace has been shut down.</p><button type="button" onClick={onRestart}><Power size={17}/> Start Sadat XP again</button></div></section>;
}

function WindowFrame({ item, app, onPatch, onClose, onMinimize, onFocus, compact, children }) {
  const interaction = useRef(null);
  const [isInteracting, setIsInteracting] = useState(false);

  const startDrag = (event) => {
    if (event.button !== 0 || event.target.closest("button") || item.maximized) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    interaction.current = { type: "drag", pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, x: item.x, y: item.y };
    setIsInteracting(true);
    onFocus(item.id);
  };

  const startResize = (event) => {
    if (event.button !== 0 || item.maximized) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    interaction.current = { type: "resize", pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, width: item.width, height: item.height };
    setIsInteracting(true);
    onFocus(item.id);
  };

  const moveInteraction = (event) => {
    const current = interaction.current;
    if (!current || current.pointerId !== event.pointerId) return;
    const dx = event.clientX - current.startX;
    const dy = event.clientY - current.startY;
    if (current.type === "drag") {
      const maxX = Math.max(0, window.innerWidth - item.width - 5);
      const maxY = Math.max(0, window.innerHeight - 72);
      onPatch(item.id, { x: Math.max(compact ? 1 : -item.width + 120, Math.min(maxX, current.x + dx)), y: Math.max(0, Math.min(maxY, current.y + dy)) });
    } else {
      const minWidth = compact ? 205 : 360;
      const minHeight = compact ? 190 : 260;
      onPatch(item.id, {
        width: Math.max(minWidth, Math.min(window.innerWidth - item.x - 5, current.width + dx)),
        height: Math.max(minHeight, Math.min(window.innerHeight - item.y - 48, current.height + dy))
      });
    }
  };

  const endInteraction = (event) => {
    if (!interaction.current || interaction.current.pointerId !== event.pointerId) return;
    interaction.current = null;
    setIsInteracting(false);
    try { event.currentTarget.releasePointerCapture(event.pointerId); } catch { /* pointer already released */ }
  };

  const toggleMaximize = () => onPatch(item.id, { maximized: !item.maximized });

  return (
    <section className={`xp-window${item.active ? " is-active" : ""}${isInteracting ? " is-interacting" : ""}${item.maximized ? " is-maximized" : ""}${compact ? " is-compact" : ""}`}
      style={{ zIndex: item.z, ...(item.maximized ? {} : { left: item.x, top: item.y, width: item.width, height: item.height }) }}
      onPointerDown={() => onFocus(item.id)} aria-label={`${app.label} application window`}>
      <header className="window-titlebar" onPointerDown={startDrag} onPointerMove={moveInteraction} onPointerUp={endInteraction} onPointerCancel={endInteraction}
        onDoubleClick={(event) => { if (!event.target.closest("button")) toggleMaximize(); }}>
        <span className="window-title-icon"><AppIcon id={item.id} size={compact ? 14 : 16}/></span>
        <span className="window-title-text">{app.label}</span>
        <div className="window-controls">
          <button type="button" className="window-control" aria-label={`Minimize ${app.label}`} onClick={() => onMinimize(item.id)}><Minus size={compact ? 11 : 13}/></button>
          <button type="button" className="window-control" aria-label={item.maximized ? "Restore window" : "Maximize window"} onClick={toggleMaximize}><Maximize2 size={compact ? 10 : 11}/></button>
          <button type="button" className="window-control close-control" aria-label={`Close ${app.label}`} onClick={() => onClose(item.id)}><X size={compact ? 11 : 13}/></button>
        </div>
      </header>
      <div className="window-menubar"><span>File</span><span>Edit</span><span>View</span><span>Help</span></div>
      <div className="window-content">{children}</div>
      {!item.maximized && <div className="window-resize-handle" onPointerDown={startResize} onPointerMove={moveInteraction} onPointerUp={endInteraction} onPointerCancel={endInteraction} aria-label="Resize window" role="presentation"/>}
      <footer className="window-statusbar"><span><ShieldCheck size={11}/> Ready</span><span>{app.short}</span></footer>
    </section>
  );
}

function ApplicationContent({ id, openApp }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [aboutSections, setAboutSections] = useState({ social: true, skills: true, software: true });
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState([
    { kind: "system", text: "Sadat Workspace [Version 1.2]" },
    { kind: "system", text: 'Type "help" to see available commands.' }
  ]);

  const runCommand = (event) => {
    event.preventDefault();
    const raw = terminalInput.trim();
    if (!raw) return;
    const command = raw.toLowerCase();
    const responses = {
      help: "Available commands: about, projects, engineering, gtm, skills, resume, contact, github, clear",
      about: "Full-Stack Developer · Core Engineering × GTM Engineering · Forward Deployed Engineering mindset · Bangladesh.",
      engineering: "Open Engineering Lab to explore the current technical toolkit and engineering interests.",
      gtm: "GTM engineering connects data, workflows, integrations, and feedback loops. Open GTM Systems to explore the framework.",
      skills: skillGroups.flatMap((group) => group.skills).join(", "),
      resume: profile.resume ? "Opening résumé." : "The résumé PDF has not been added yet. Add it in data/portfolio.js and public/documents/.",
      contact: profile.email ? `Email: ${profile.email}` : "Contact details are waiting to be added in data/portfolio.js.",
      github: profile.github || "GitHub profile URL has not been configured yet.",
      projects: "Opening Project Explorer. Project entries are candidates and need verified links, screenshots, and status before publication."
    };
    if (command === "clear") {
      setTerminalHistory([]);
      setTerminalInput("");
      return;
    }
    let response = responses[command] || `Command not found: ${raw}. Type "help" for available commands.`;
    setTerminalHistory((history) => [...history, { kind: "input", text: `visitor@ sadat-workspace:~$ ${raw}` }, { kind: "output", text: response }].slice(-24));
    setTerminalInput("");
    if (["projects", "engineering", "gtm", "about", "resume", "contact"].includes(command)) openApp(command === "projects" ? "projects" : command === "engineering" ? "engineering" : command === "gtm" ? "gtm" : command);
  };

  if (id === "about") {
    const socialLinks = [
      { label: "GitHub", detail: "Code & projects", href: profile.github, Icon: Github },
      { label: "LinkedIn", detail: "Professional network", href: profile.linkedin, Icon: Linkedin },
      { label: "Instagram", detail: "Updates & snapshots", href: profile.instagram, Icon: Instagram },
      { label: "Facebook", detail: "Connect socially", href: profile.facebook, Icon: Facebook },
      { label: "Email", detail: profile.email, href: profile.email ? `mailto:${profile.email}` : "", Icon: Mail }
    ].filter((link) => link.href);

    const skillItems = [
      { label: "Problem discovery", Icon: HelpCircle },
      { label: "Full-stack development", Icon: Code2 },
      { label: "Product thinking", Icon: Sparkles },
      { label: "API & realtime systems", Icon: Wifi },
      { label: "GTM workflow design", Icon: Workflow }
    ];

    const softwareItems = [
      { label: "JavaScript", Icon: Code2 },
      { label: "React & Next.js", Icon: Globe2 },
      { label: "Tailwind CSS", Icon: Sparkles },
      { label: "Node.js & REST APIs", Icon: Terminal },
      { label: "Cloudflare", Icon: Wifi },
      { label: "Git & GitHub", Icon: Github },
      { label: "VS Code", Icon: Monitor }
    ];

    const taskSections = [
      { id: "social", title: "Social Links", items: socialLinks },
      { id: "skills", title: "Skills", items: skillItems },
      { id: "software", title: "Software / Stack", items: softwareItems }
    ];

    const toggleTaskSection = (sectionId) => {
      setAboutSections((current) => ({ ...current, [sectionId]: !current[sectionId] }));
    };

    return (
      <div className="app-page about-page about-webview">
        <aside className="about-task-sidebar" aria-label="About Me task pane">
          <div className="about-sidebar-caption">
            <span>About this page</span>
            <small>PERSONAL WEB VIEW</small>
          </div>
          {taskSections.map((section) => (
            <section className="about-task-section" key={section.id}>
              <button
                type="button"
                className="about-task-heading"
                onClick={() => toggleTaskSection(section.id)}
                aria-expanded={Boolean(aboutSections[section.id])}
              >
                <span>{section.title}</span>
                <ChevronDown size={14} className={aboutSections[section.id] ? "" : "is-collapsed"} />
              </button>
              {aboutSections[section.id] && (
                <div className="about-task-items">
                  {section.items.map((item) => {
                    const ItemIcon = item.Icon;
                    return item.href ? (
                      <a className="about-task-link" href={item.href} target="_blank" rel="noreferrer" key={item.label}>
                        <span className="about-task-icon"><ItemIcon size={14}/></span>
                        <span className="about-task-copy"><b>{item.label}</b><small>{item.detail}</small></span>
                        <ExternalLink size={10} className="about-task-external"/>
                      </a>
                    ) : (
                      <div className="about-task-link about-task-static" key={item.label}>
                        <span className="about-task-icon"><ItemIcon size={14}/></span>
                        <span className="about-task-copy"><b>{item.label}</b></span>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          ))}
          <div className="about-sidebar-footer"><ShieldCheck size={12}/> Built with curiosity in Bangladesh</div>
        </aside>

        <section className="about-main-pane" aria-label="About Me content">
          <div className="about-main-scroll">
            <header className="about-main-header">
              <div>
                <span className="about-main-kicker">WELCOME TO MY SPACE</span>
                <h1>About Me</h1>
                <p>{profile.positioning} <span>·</span> {profile.mindset}</p>
              </div>
              <span className="about-main-badge"><Globe2 size={12}/> {profile.location}</span>
            </header>

            <div className="about-story-list">
              <article className="about-story-card">
                <div className="about-story-avatar">
                  {profile.photo ? <img src={profile.photo} alt={profile.name}/> : <UserRound size={25}/>}
                </div>
                <div className="about-story-copy">
                  <span className="about-story-label">01 / INTRODUCTION</span>
                  <h2>Hi, I'm {profile.name}.</h2>
                  <p>I'm a {profile.title.toLowerCase()} based in {profile.location}. I work at the intersection of core software engineering and GTM engineering, while developing a forward-deployed mindset: understanding the real environment, working close to the problem, and building solutions that create practical value.</p>
                </div>
              </article>

              <article className="about-story-card">
                <div className="about-story-avatar about-story-symbol"><Lightbulb size={23}/></div>
                <div className="about-story-copy">
                  <span className="about-story-label">02 / HOW I THINK</span>
                  <h2>Useful beats complicated.</h2>
                  <p>I enjoy moving from understanding a problem to shaping a solution, building across the stack, and improving the result. I care about clear interfaces, dependable foundations, thoughtful trade-offs, and making the whole experience feel coherent—not just getting a feature to work.</p>
                </div>
              </article>

              <article className="about-story-card">
                <div className="about-story-avatar about-story-symbol"><Target size={23}/></div>
                <div className="about-story-copy">
                  <span className="about-story-label">03 / CURRENT DIRECTION</span>
                  <h2>Engineering across the stack—and beyond it.</h2>
                  <p>My current direction is to strengthen full-stack engineering while exploring integrations, automation, data, and customer-facing problem solving. I'm building toward a forward-deployed engineering approach that connects technical execution with real user and business needs.</p>
                </div>
              </article>

              <article className="about-story-card about-story-closing">
                <div className="about-story-avatar about-story-symbol"><Compass size={23}/></div>
                <div className="about-story-copy">
                  <span className="about-story-label">04 / THE PRINCIPLE</span>
                  <h2>Stay curious. Ship with purpose.</h2>
                  <p>I value learning in the open, testing assumptions early, and improving through real feedback. This portfolio is a living workspace for that journey.</p>
                </div>
              </article>
            </div>
            <footer className="about-main-footer"><span>Sadat Shafin</span><span>PERSONAL PROFILE · SADAT XP</span></footer>
          </div>
        </section>
      </div>
    );
  }

  if (id === "engineering") {
    return (
      <div className="app-page">
        <PageHeading kicker="CORE SOFTWARE ENGINEERING" title="Engineering Lab" description="The technologies and engineering areas reflected in recent project work. The list is intentionally editable; keep only the tools you can confidently discuss and demonstrate." />
        <div className="skill-groups">
          {skillGroups.map((group) => <section className="skill-card" key={group.title}><div className="skill-card-head"><Code2 size={17}/><h3>{group.title}</h3></div><p>{group.description}</p><div className="chip-list">{group.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div></section>)}
        </div>
        <div className="notice-panel"><ShieldCheck size={17}/><p><strong>Evidence over percentages.</strong> This portfolio avoids invented proficiency scores. Add repository examples and technical case studies to demonstrate each capability.</p></div>
      </div>
    );
  }

  if (id === "gtm") {
    return (
      <div className="app-page">
        <PageHeading kicker="GO-TO-MARKET ENGINEERING" title="GTM Systems" description="Engineering the technical systems that help teams understand, reach, serve, and learn from customers." />
        <div className="gtm-intro"><div className="gtm-symbol"><Workflow size={32}/></div><div><h3>Engineering meets distribution</h3><p>GTM Engineering is presented here as a technical discipline—not as a synonym for running campaigns. The focus is on reliable data, integrations, automation, and measurable workflows.</p></div></div>
        <div className="gtm-grid">{gtmPillars.map((pillar, index) => <article className="gtm-card" key={pillar.title}><span className="step-number">0{index + 1}</span><h3>{pillar.title}</h3><p>{pillar.detail}</p></article>)}</div>
        <div className="empty-state-panel"><div className="empty-state-icon"><HardDrive size={23}/></div><div><h3>Implementation showcase coming next</h3><p>Add a real GTM engineering build—such as a CRM integration, data enrichment workflow, lead routing system, or analytics pipeline—with architecture, screenshots, and verified outcomes.</p><span className="status-label">No completed GTM case study configured yet</span></div></div>
      </div>
    );
  }

  if (id === "projects") {
    const selected = projects.find((project) => project.id === selectedProject);
    return (
      <div className="app-page">
        {selected ? <>
          <button type="button" className="back-link" onClick={() => setSelectedProject(null)}><ArrowLeft size={14}/> Back to projects</button>
          <PageHeading kicker={selected.category} title={selected.name} description={selected.summary}/>
          <div className="project-detail-grid"><div className="detail-box"><h3>Technology noted in project context</h3><div className="chip-list">{selected.stack.map((item) => <span className="skill-chip" key={item}>{item}</span>)}</div></div><div className="detail-box"><h3>Evidence to add</h3><p>{selected.evidence}</p></div></div>
          <div className="notice-panel"><ShieldCheck size={17}/><p><strong>Publication check:</strong> confirm current status, your exact contribution, working features, repository, demo, and screenshots before treating this as a finished case study.</p></div>
          <div className="project-links">{selected.github && <a href={selected.github} target="_blank" rel="noreferrer"><Github size={15}/> Source code <ArrowUpRight size={13}/></a>}{selected.demo && <a href={selected.demo} target="_blank" rel="noreferrer"><Globe2 size={15}/> Live demo <ArrowUpRight size={13}/></a>}</div>
        </> : <>
          <PageHeading kicker="SELECTED WORK" title="Project Explorer" description="A starting shortlist of projects to turn into evidence-led engineering case studies." />
          <div className="project-grid">{projects.map((project, index) => <article className="project-card" key={project.id}><div className={`project-art project-art-${index + 1}`}><span className="project-art-mark">{project.name.split(" ").map((part) => part[0]).join("").slice(0, 3)}</span><span className="project-art-index">PROJECT 0{index + 1}</span></div><div className="project-card-body"><span className="project-category">{project.category}</span><h3>{project.name}</h3><p>{project.summary}</p><div className="project-card-foot"><span className="status-label">{project.status}</span><button type="button" className="text-action" onClick={() => setSelectedProject(project.id)}>Explore <ChevronRight size={14}/></button></div></div></article>)}</div>
          <p className="placeholder-note"><HelpCircle size={13}/> These are project candidates, not claims of completed or currently deployed work. Add evidence before publishing.</p>
        </>}
      </div>
    );
  }

  if (id === "terminal") {
    return (
      <div className="terminal-app">
        <div className="terminal-toolbar"><span><span className="terminal-dot"/> Portfolio Shell</span><span>visitor@ sadat-workspace</span></div>
        <div className="terminal-output" aria-live="polite">{terminalHistory.map((line, index) => <p className={`terminal-line ${line.kind}`} key={`${index}-${line.text}`}>{line.text}</p>)}</div>
        <form className="terminal-form" onSubmit={runCommand}><label htmlFor="terminal-command">visitor@ sadat-workspace:~$</label><input id="terminal-command" value={terminalInput} onChange={(event) => setTerminalInput(event.target.value)} autoComplete="off" spellCheck="false" aria-label="Enter portfolio command"/><button type="submit" aria-label="Run command"><Send size={15}/></button></form>
        <div className="terminal-hint">Try <button type="button" onClick={() => setTerminalInput("help")}>help</button>, <button type="button" onClick={() => setTerminalInput("projects")}>projects</button>, or <button type="button" onClick={() => setTerminalInput("gtm")}>gtm</button>.</div>
      </div>
    );
  }

  if (id === "notes") {
    return (
      <div className="app-page">
        <PageHeading kicker="ENGINEERING PHILOSOPHY" title="Field Notes" description="A few working principles that shape how I approach building software. Replace or expand these with your own real experiences over time." />
        <div className="notes-list">{fieldNotes.map((note, index) => <article className="note-card" key={note.title}><div className="note-index">0{index + 1}</div><div><span className="note-tag">{note.tag}</span><h3>{note.title}</h3><p>{note.text}</p></div></article>)}</div>
        <div className="fde-flow"><h3>A forward-deployed way of thinking</h3><div className="flow-steps">{["Discover", "Understand", "Prototype", "Build", "Integrate", "Deploy", "Learn"].map((step, index) => <span key={step}>{step}{index < 6 && <ChevronRight size={13}/>}</span>)}</div><p>This describes an approach and learning direction—not a claim of prior enterprise FDE employment.</p></div>
      </div>
    );
  }

  if (id === "resume") {
    return (
      <div className="app-page">
        <PageHeading kicker="PROFESSIONAL PROFILE" title="Resume" description="A concise, recruiter-friendly view of professional experience, education, projects, and skills." />
        <div className="resume-preview"><div className="resume-preview-top"><FileText size={34}/><div><strong>{profile.name}</strong><span>{profile.title}</span><small>{profile.location}</small></div></div><div className="resume-skeleton"><span/><span/><span/><span/><span/><span/></div><div className="resume-missing"><FileText size={24}/><h3>Résumé PDF not added yet</h3><p>Add your real résumé to <code>public/documents/</code>, then set the path in <code>data/portfolio.js</code>.</p>{profile.resume && <a className="primary-action" href={profile.resume} download><Download size={15}/> Download résumé</a>}</div></div>
      </div>
    );
  }

  if (id === "contact") {
    const links = [
      { label: "Email", value: profile.email, href: `mailto:${profile.email}?subject=${encodeURIComponent("Hello Sadat")}`, Icon: Mail, isEmail: true },
      { label: "GitHub", value: profile.github, href: profile.github, Icon: Github },
      { label: "Instagram", value: profile.instagram, href: profile.instagram, Icon: Instagram },
      { label: "Facebook", value: profile.facebook, href: profile.facebook, Icon: Facebook },
      { label: "LinkedIn", value: profile.linkedin, href: profile.linkedin, Icon: Linkedin }
    ].filter((item) => Boolean(item.value && item.href));
    return (
      <div className="app-page contact-page">
        <PageHeading kicker="LET'S CONNECT" title="Contact Me" description="For engineering conversations, collaboration, and opportunities to build useful things together." />
        <div className="contact-card"><div className="contact-orb"><Mail size={28}/></div><h3>Have a thoughtful problem to solve?</h3><p>I'd be happy to hear from you. Send me an email directly or find me on social platforms.</p>
          <a className="contact-email-primary" href={`mailto:${profile.email}?subject=${encodeURIComponent("Hello Sadat")}`}><Mail size={17}/><span><b>{profile.email}</b><small>Open your email app to write a message</small></span><ArrowUpRight size={16}/></a>
          <div className="contact-links">{links.filter((item) => !item.isEmail).map(({ label, value, href, Icon }) => <a href={href} key={label} target="_blank" rel="noreferrer"><Icon size={17}/><span><b>{label}</b><small>{value.replace(/^https?:\/\//, "")}</small></span><ArrowUpRight size={15}/></a>)}</div>
          <div className="location-chip"><Globe2 size={14}/> Based in {profile.location}</div>
        </div>
      </div>
    );
  }

  return null;
}

function PageHeading({ kicker, title, description }) {
  return <div className="page-heading"><span className="eyebrow">{kicker}</span><h1>{title}</h1><p>{description}</p></div>;
}

function StartAppGlyph({ id }) {
  if (id === "projects") return <span className="ie-start-glyph">e</span>;
  if (id === "resume") return <span className="pdf-start-glyph">PDF</span>;
  if (id === "about") return <span className="about-start-glyph"><UserRound size={18}/></span>;
  if (id === "contact") return <span className="contact-start-glyph"><Mail size={18}/></span>;
  return <AppIcon id={id} size={19}/>;
}

function DesktopIcon({ app, onOpen, selected, onSelect }) {
  const icon = app.id === "projects" ? <span className="ie-desktop-icon">e</span>
    : app.id === "resume" ? <span className="pdf-desktop-icon"><small>PDF</small><FileText size={34}/></span>
    : app.id === "about" ? <span className="about-desktop-icon"><UserRound size={27}/></span>
    : app.id === "contact" ? <span className="contact-desktop-icon"><Mail size={29}/></span>
    : <AppIcon id={app.id} size={29}/>;
  return <button type="button" className={`desktop-icon${selected ? " selected" : ""}`} onClick={() => { onSelect(app.id); onOpen(app.id); }} title={`Open ${desktopLabels[app.id]}`}>
    <span className={`desktop-icon-art icon-${app.id}`}>{icon}</span><span>{desktopLabels[app.id]}</span>
  </button>;
}

function StartMenu({ onOpen, onLogOff, onPower, onInfo, onClose, recentIds = [] }) {
  const [allProgramsOpen, setAllProgramsOpen] = useState(false);
  const [recentOpen, setRecentOpen] = useState(false);
  const pinned = [
    { id: "about", label: "About Me", description: "A little about the person behind the projects." },
    { id: "engineering", label: "Engineering Lab", description: "Core software engineering and technical interests." },
    { id: "gtm", label: "GTM Systems", description: "Technical systems that support go-to-market operations." },
    { id: "projects", label: "My Projects", description: "Selected projects and engineering case studies." },
    { id: "resume", label: "My Resume", description: "Professional background and résumé." },
    { id: "terminal", label: "Command Prompt", description: "Explore this portfolio through commands." },
    { id: "contact", label: "Contact Me", description: profile.email }
  ];
  const social = [
    { label: "Instagram", href: profile.instagram, Icon: Instagram },
    { label: "GitHub", href: profile.github, Icon: Github },
    { label: "Facebook", href: profile.facebook, Icon: Facebook },
    { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin }
  ];
  const recentApps = recentIds.map((id) => applications.find((app) => app.id === id)).filter(Boolean).slice(0, 4);
  const remainingApps = applications;

  return <div className="start-menu" role="menu" aria-label="Start menu">
    <div className="start-menu-user">
      <div className="start-user-avatar">{profile.photo ? <img src={profile.photo} alt=""/> : <UserRound size={30}/>}</div>
      <div className="start-user-copy"><b>{profile.name}</b><small>{profile.title}</small></div>
    </div>
    <div className="start-menu-body">
      <div className="start-menu-apps">
        <span className="start-menu-label">PINNED PROGRAMS</span>
        <div className="start-menu-pinned-list">
          {pinned.map((app) => <button className="start-menu-entry" role="menuitem" type="button" key={app.id} onClick={() => { onOpen(app.id); onClose(); }}>
            <span className={`start-app-icon start-icon-${app.id}`}><StartAppGlyph id={app.id}/></span>
            <span className="start-entry-copy"><b>{app.label}</b><small>{app.description}</small></span>
          </button>)}
        </div>
        <button className="all-programs-button" type="button" onClick={() => setAllProgramsOpen((value) => !value)} aria-expanded={allProgramsOpen}><b>All Programs</b><ChevronRight size={22}/></button>
        {allProgramsOpen && <div className="all-programs-panel">{remainingApps.map((app) => <button type="button" key={app.id} onClick={() => { onOpen(app.id); onClose(); }}><span className="start-app-icon"><StartAppGlyph id={app.id}/></span><b>{desktopLabels[app.id]}</b></button>)}</div>}
      </div>
      <aside className="start-menu-side">
        <span className="start-menu-label">PLACES & SYSTEM</span>
        {social.map(({ label, href, Icon }) => <a className={`start-side-link social-${label.toLowerCase()}`} href={href} key={label} target="_blank" rel="noreferrer" onClick={onClose}><Icon size={27}/><b>{label}</b></a>)}
        <div className="start-menu-separator"/>
        <button className="start-side-link recent-link" type="button" onClick={() => setRecentOpen((value) => !value)} aria-expanded={recentOpen}><ClockIcon/><b>Recently Used</b><ChevronRight className={recentOpen ? "recent-chevron is-open" : "recent-chevron"} size={15}/></button>
        {recentOpen && <div className="recent-apps-panel">{recentApps.length ? recentApps.map((app) => <button type="button" key={app.id} onClick={() => { onOpen(app.id); onClose(); }}><AppIcon id={app.id} size={16}/>{desktopLabels[app.id]}</button>) : <small>No recently used applications yet.</small>}</div>}
        <button className="start-side-link" type="button" onClick={() => { onInfo(); onClose(); }}><Monitor size={24}/><span><b>System Information</b><small>Workspace details</small></span></button>
        <button className="start-side-link" type="button" onClick={() => { onOpen("notes"); onClose(); }}><HelpCircle size={24}/><span><b>Help and Support</b><small>Engineering field notes</small></span></button>
        <div className="start-menu-owner"><span>Bangladesh</span><small>Sadat Developer Workspace</small></div>
      </aside>
    </div>
    <div className="start-menu-footer"><span className="start-footer-caption">SADAT XP · DEVELOPER WORKSPACE</span><div><button className="logoff-action" type="button" onClick={onLogOff}><span className="footer-action-icon"><LogOut size={17}/></span><b>Log Off</b></button><button className="shutdown-action" type="button" onClick={onPower}><span className="footer-action-icon"><Power size={18}/></span><b>Shut Down</b></button></div></div>
  </div>;
}

function ClockIcon() {
  return <span className="recent-clock-icon"><Clock size={16}/></span>;
}

export default function PortfolioOS() {
  const [screen, setScreen] = useState("checking");
  const firstVisitCheckDone = useRef(false);
  const [windows, setWindows] = useState([]);
  const [recentIds, setRecentIds] = useState([]);
  const [compact, setCompact] = useState(false);
  const [topZ, setTopZ] = useState(10);
  const [startOpen, setStartOpen] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const [contextSubmenu, setContextSubmenu] = useState(false);
  const [desktopNotice, setDesktopNotice] = useState(false);
  const [trayPanel, setTrayPanel] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [crtEnabled, setCrtEnabled] = useState(false);
  const [sortMode, setSortMode] = useState("default");
  const [refreshNotice, setRefreshNotice] = useState(false);
  const [powerMenu, setPowerMenu] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const workspaceRef = useRef(null);
  const restoreWindowsRef = useRef([]);
  const startupAudioRef = useRef(null);
  const { time, date } = useDhakaClock();

  useEffect(() => {
    // Read this once after hydration so the server and first client render match.
    // localStorage persists across tabs and browser restarts for this site/browser profile.
    // The ref also prevents React Strict Mode's development effect replay from
    // treating the first visit as a returning visit.
    if (firstVisitCheckDone.current) return;
    firstVisitCheckDone.current = true;

    let hasSeenBoot = false;
    try {
      hasSeenBoot = window.localStorage.getItem(BOOT_SEEN_STORAGE_KEY) === "1";
      if (!hasSeenBoot) window.localStorage.setItem(BOOT_SEEN_STORAGE_KEY, "1");
    } catch {
      // If browser storage is blocked, preserve the full first-visit experience.
      hasSeenBoot = false;
    }

    setScreen(hasSeenBoot ? "login" : "boot");
  }, []);

  useEffect(() => {
    const audio = new Audio("/assets/sounds/windows-xp-startup.mp3");
    audio.preload = "auto";
    audio.volume = 0.65;
    startupAudioRef.current = audio;

    return () => {
      audio.pause();
      audio.currentTime = 0;
      startupAudioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (screen !== "boot") return undefined;
    // The first-visit startup is deliberately short. Returning visits bypass it.
    // The CSS animation runs independently and is automatically unmounted here.
    const timer = window.setTimeout(() => setScreen("login"), BOOT_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [screen]);

  useEffect(() => {
    if (screen !== "welcome") return undefined;
    const timer = window.setTimeout(() => setScreen("desktop"), 1550);
    return () => window.clearTimeout(timer);
  }, [screen]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener?.("change", update);
    if (!media.addEventListener) media.addListener(update);
    return () => {
      media.removeEventListener?.("change", update);
      if (!media.removeEventListener) media.removeListener(update);
    };
  }, []);

  useEffect(() => {
    const update = () => setIsOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => { window.removeEventListener("online", update); window.removeEventListener("offline", update); };
  }, []);

  const login = () => {
    setScreen("welcome");

    const audio = startupAudioRef.current;
    if (!soundEnabled || !audio) return;

    audio.pause();
    audio.currentTime = 0;
    audio.play().catch(() => {
      // Audio may be blocked by browser settings.
      // The portfolio remains fully functional.
    });
  };

  const toggleSound = () => {
    setSoundEnabled((current) => {
      const next = !current;

      if (!next && startupAudioRef.current) {
        startupAudioRef.current.pause();
        startupAudioRef.current.currentTime = 0;
      }

      return next;
    });
  };

  const openApp = useCallback((id) => {
    const app = applications.find((entry) => entry.id === id);
    if (!app || typeof window === "undefined") return;
    setStartOpen(false);
    setContextMenu(null);
    setTrayPanel(null);
    setRecentIds((current) => [id, ...current.filter((entry) => entry !== id)].slice(0, 5));
    setWindows((current) => {
      const existing = current.find((item) => item.id === id);
      const nextZ = topZ + 1;
      if (existing) return current.map((item) => item.id === id ? { ...item, minimized: false, active: true, z: nextZ } : { ...item, active: false });
      const defaults = WINDOW_DEFAULTS[id];
      const narrow = window.innerWidth <= 767;
      const tablet = window.innerWidth > 767 && window.innerWidth <= 1023;
      const width = narrow ? Math.max(218, window.innerWidth - 72) : tablet ? Math.min(defaults.width, window.innerWidth - 100) : Math.min(defaults.width, window.innerWidth - 90);
      const height = narrow ? Math.max(250, window.innerHeight - 76) : Math.min(defaults.height, window.innerHeight - 105);
      const x = narrow ? Math.min(64, Math.max(4, window.innerWidth - width - 4)) : Math.min(defaults.x, Math.max(8, window.innerWidth - width - 8));
      const y = narrow ? 9 : Math.min(defaults.y, Math.max(8, window.innerHeight - height - 52));
      return [...current.map((item) => ({ ...item, active: false })), { id, x, y, width, height, z: nextZ, active: true, minimized: false, maximized: false }];
    });
    setTopZ((value) => value + 1);
  }, [topZ]);

  const closeWindow = (id) => {
    setWindows((current) => {
      const next = current.filter((item) => item.id !== id);
      if (next.length && !next.some((item) => item.active && !item.minimized)) {
        const fallback = next.filter((item) => !item.minimized).at(-1);
        return next.map((item) => ({ ...item, active: Boolean(fallback) && item.id === fallback.id }));
      }
      return next;
    });
  };

  const minimizeWindow = (id) => setWindows((current) => current.map((item) => item.id === id ? { ...item, minimized: true, active: false } : item));

  const focusWindow = (id) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((current) => current.map((item) => ({ ...item, minimized: item.id === id ? false : item.minimized, active: item.id === id, z: item.id === id ? nextZ : item.z })));
  };

  const patchWindow = (id, patch) => setWindows((current) => current.map((item) => item.id === id ? { ...item, ...patch } : item));

  const toggleShowDesktop = () => {
    const openItems = windows.filter((item) => !item.minimized);
    if (openItems.length) {
      restoreWindowsRef.current = openItems.map((item) => item.id);
      setWindows((current) => current.map((item) => ({ ...item, minimized: true, active: false })));
    } else {
      const ids = restoreWindowsRef.current.length ? restoreWindowsRef.current : windows.map((item) => item.id);
      setWindows((current) => current.map((item) => ({ ...item, minimized: !ids.includes(item.id), active: ids.includes(item.id) && item.id === ids[ids.length - 1] })));
    }
  };

  const taskbarClick = (item) => {
    if (item.minimized || !item.active) focusWindow(item.id);
    else minimizeWindow(item.id);
  };

  const logOff = () => {
    setStartOpen(false);
    setPowerMenu(false);
    setWindows([]);
    setScreen("login");
  };

  const shutDown = () => {
    setStartOpen(false);
    setPowerMenu(false);
    setWindows([]);
    setScreen("shutdown");
  };

  const restart = () => {
    setWindows([]);
    setStartOpen(false);
    setContextMenu(null);
    setPowerMenu(false);
    setScreen("boot");
  };

  const showContextMenu = (event) => {
    if (screen !== "desktop" || event.target.closest(".xp-window")) return;
    event.preventDefault();
    const rect = workspaceRef.current?.getBoundingClientRect();
    const x = event.clientX - (rect?.left || 0);
    const y = event.clientY - (rect?.top || 0);
    setContextMenu({ x: Math.min(x, Math.max(4, window.innerWidth - 215)), y: Math.min(y, Math.max(4, window.innerHeight - 280)) });
    setContextSubmenu(false);
    setStartOpen(false);
    setTrayPanel(null);
  };

  const refreshDesktop = () => {
    setSelectedIcon(null);
    setSortMode("default");
    setContextMenu(null);
    setRefreshNotice(true);
    window.setTimeout(() => setRefreshNotice(false), 1700);
  };

  const enterFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await workspaceRef.current?.requestFullscreen?.();
    } catch {
      setDesktopNotice(true);
    }
    setContextMenu(null);
  };

  useEffect(() => {
    if (screen !== "desktop") return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setStartOpen(false);
        setContextMenu(null);
        setTrayPanel(null);
        setPowerMenu(false);
      }
      if (event.altKey && /^[1-8]$/.test(event.key)) openApp(applications[Number(event.key) - 1]?.id);
    };
    const handlePointerDown = (event) => {
      if (!event.target.closest(".start-menu") && !event.target.closest(".start-button")) setStartOpen(false);
      if (!event.target.closest(".desktop-context-menu")) setContextMenu(null);
      if (!event.target.closest(".tray-panel") && !event.target.closest(".tray-tool")) setTrayPanel(null);
      if (!event.target.closest(".power-options") && !event.target.closest(".shutdown-button")) setPowerMenu(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => { window.removeEventListener("keydown", handleKeyDown); window.removeEventListener("pointerdown", handlePointerDown); };
  }, [screen, openApp]);

  const orderedApplications = [...applications].sort((a, b) => sortMode === "name" ? desktopLabels[a.id].localeCompare(desktopLabels[b.id]) : sortMode === "type" ? a.id.localeCompare(b.id) : applications.indexOf(a) - applications.indexOf(b));
  const visibleWindows = windows.filter((item) => !item.minimized);

  if (screen === "checking") return <main className="portfolio-os system-root startup-checking" aria-label="Preparing Sadat XP" />;
  if (screen === "boot") return <main className="portfolio-os system-root"><BootScreen onSkip={() => setScreen("login")}/></main>;
  if (screen === "login") return <main className="portfolio-os system-root"><LoginScreen onLogin={login} onRestart={restart}/></main>;
  if (screen === "welcome") return <main className="portfolio-os system-root"><WelcomeScreen/></main>;
  if (screen === "shutdown") return <main className="portfolio-os system-root"><ShutdownScreen onRestart={restart}/></main>;

  return (
    <main ref={workspaceRef} className={`portfolio-os desktop-mode${crtEnabled ? " crt-enabled" : ""}`} onContextMenu={showContextMenu}>
      <div className="desktop-wallpaper" aria-hidden="true"/>
      <div className="desktop-icon-grid" aria-label="Desktop applications">{orderedApplications.map((app) => <DesktopIcon key={app.id} app={app} onOpen={openApp} selected={selectedIcon === app.id} onSelect={setSelectedIcon}/>)}</div>
      <div className="desktop-windows" onPointerDown={(event) => { if (event.target === event.currentTarget) setSelectedIcon(null); }}>
        {visibleWindows.map((item) => {
          const app = applications.find((entry) => entry.id === item.id);
          return <WindowFrame key={item.id} item={item} app={app} onPatch={patchWindow} onClose={closeWindow} onMinimize={minimizeWindow} onFocus={focusWindow} compact={compact}><ApplicationContent id={item.id} openApp={openApp}/></WindowFrame>;
        })}
      </div>

      {desktopNotice && <div className="desktop-notice"><div className="notice-title"><Info size={15}/> System Information <button type="button" aria-label="Close" onClick={() => setDesktopNotice(false)}><X size={14}/></button></div><b>Sadat XP · Version 1.2</b><p>Windows XP-inspired developer portfolio. Core Engineering × GTM Engineering · Forward Deployed Engineering mindset.</p><small>Designed for desktop, tablet and mobile browsers.</small></div>}
      {refreshNotice && <div className="desktop-toast"><Check size={14}/> Desktop refreshed</div>}

      {contextMenu && <div className="desktop-context-menu" style={{ left: contextMenu.x, top: contextMenu.y }} role="menu">
        <div className="context-sub-wrap"><button type="button" onClick={() => setContextSubmenu((value) => !value)}><span>Arrange Icons By</span><ChevronRight size={13}/></button>{contextSubmenu && <div className="context-submenu"><button type="button" onClick={() => { setSortMode("name"); setContextMenu(null); }}>Name {sortMode === "name" && <Check size={12}/>}</button><button type="button" onClick={() => { setSortMode("type"); setContextMenu(null); }}>Type {sortMode === "type" && <Check size={12}/>}</button><button type="button" onClick={() => { setSortMode("default"); setContextMenu(null); }}>Default order {sortMode === "default" && <Check size={12}/>}</button></div>}</div>
        <button type="button" onClick={refreshDesktop}><RefreshCw size={13}/> Refresh Desktop</button>
        <button type="button" onClick={toggleShowDesktop}><Monitor size={13}/> Show Desktop</button>
        <button type="button" onClick={() => { setDesktopNotice(true); setContextMenu(null); }}><Terminal size={13}/> Check Version</button>
        <button type="button" onClick={() => { setCrtEnabled((value) => !value); setContextMenu(null); }}>{crtEnabled ? <Check size={13}/> : <span className="context-check-space"/>} CRT Effect</button>
        <button type="button" onClick={enterFullscreen}><Maximize2 size={13}/> Fullscreen</button>
        <div className="context-separator"/>
        <button type="button" onClick={() => openApp("about")}><UserRound size={13}/> About Sadat</button>
        <button type="button" onClick={() => openApp("projects")}><FolderOpen size={13}/> Open My Projects</button>
      </div>}

      {startOpen && <StartMenu onOpen={openApp} onClose={() => setStartOpen(false)} onLogOff={logOff} onPower={() => { setStartOpen(false); setPowerMenu(true); }} onInfo={() => setDesktopNotice(true)} recentIds={recentIds}/>}
      {powerMenu && <div className="power-menu-backdrop" onClick={() => setPowerMenu(false)}><div className="power-options" role="dialog" aria-modal="true" aria-label="Turn off Sadat XP" onClick={(event) => event.stopPropagation()}><div className="power-options-title"><span>Turn off Sadat XP</span><WindowsMark small/></div><div className="power-options-actions"><button type="button" onClick={restart}><span className="power-action-art restart-art"><RefreshCw size={20}/></span><b>Restart</b></button><button type="button" onClick={shutDown}><span className="power-action-art shutdown-art"><Power size={21}/></span><b>Shut Down</b></button></div><div className="power-options-footer"><button type="button" className="power-cancel" onClick={() => setPowerMenu(false)}>Cancel</button></div></div></div>}
      {screen === "sleep" && <div className="sleep-overlay" onClick={() => setScreen("desktop")}><div><Moon size={34}/><b>Sadat XP is sleeping</b><span>Tap or click to resume</span></div></div>}

      {trayPanel && <div className="tray-panel"><div className="tray-panel-title"><Info size={14}/>{trayPanel === "network" ? "Network status" : "Workspace status"}</div><p><span className={`network-dot${isOnline ? " online" : " offline"}`}/>{isOnline ? "Browser is online" : "No network connection detected"}</p><small>{trayPanel === "network" ? "Network status is provided by your browser." : "Sadat XP · Personal developer workspace"}</small></div>}

      <footer className="taskbar">
        <button type="button" className={`start-button${startOpen ? " start-active" : ""}`} onClick={() => { setStartOpen((value) => !value); setContextMenu(null); setPowerMenu(false); }} aria-expanded={startOpen}><WindowsMark/><strong>start</strong></button>
        <div className="taskbar-divider"/>
        <div className="taskbar-apps">{windows.map((item) => { const app = applications.find((entry) => entry.id === item.id); return <button type="button" key={item.id} className={`taskbar-app${item.active && !item.minimized ? " taskbar-app-active" : ""}${item.minimized ? " taskbar-app-minimized" : ""}`} onClick={() => taskbarClick(item)} title={app.label}><AppIcon id={item.id} size={15}/><span>{app.short}</span></button>; })}</div>
        <div className="system-tray">
          <button type="button" className="tray-tool" title="Network status" aria-label="Network status" onClick={() => setTrayPanel((value) => value === "network" ? null : "network")}><Wifi size={14}/></button>
          <button type="button" className="tray-tool" title={soundEnabled ? "Mute sounds" : "Enable sounds"} aria-label={soundEnabled ? "Mute sounds" : "Enable sounds"} onClick={toggleSound}>{soundEnabled ? <Volume2 size={14}/> : <VolumeX size={14}/>}</button>
          <button type="button" className="tray-tool tray-info-tool" title="Workspace information" aria-label="Workspace information" onClick={() => setTrayPanel((value) => value === "info" ? null : "info")}><Info size={14}/></button>
          <button type="button" className="tray-tool tray-show-desktop" title="Show desktop" aria-label="Show desktop" onClick={toggleShowDesktop}><Monitor size={14}/></button>
          <div className="tray-time"><b>{time || "--:--"}</b><small>{date || "BD"}</small></div>
        </div>
      </footer>
    </main>
  );
}
