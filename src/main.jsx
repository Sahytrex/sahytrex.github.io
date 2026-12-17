import { createRoot } from "react-dom/client"
import { useState } from "react"
import { ArrowDown, ArrowUpRight, ArrowUp, Menu, X, CodeXml, BrainCircuit, Cloud, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Detail } from "@/components/ui/dialog"
import { Field } from "./Field"
import "@fontsource-variable/manrope"
import "@fontsource/ibm-plex-mono/latin-400.css"
import "./styles.css"

const github = "https://github.com/Sahytrex"
const services = [
  [CodeXml, "Product engineering", "Web, mobile and SaaS applications.", "We design interfaces, build APIs and connect products to the systems people already use. For a SaaS product, that can include onboarding, team permissions and billing integrations."],
  [BrainCircuit, "AI & machine learning", "Search, prediction and automation.", "We start with a specific task, such as finding answers in a document library. We build a baseline, evaluate results against real questions and add human review where errors matter."],
  [Cloud, "Cloud & DevOps", "Infrastructure and reliable delivery.", "We build repeatable environments and release pipelines with automated tests, monitoring and rollback steps so teams can ship and diagnose changes."],
]

function Brand() {
  return <a className="brand" href="#home"><img src="/st.svg" alt="" width="48" />Sahytrex</a>
}

function Header() {
  const [open, setOpen] = useState(false)
  return <header onKeyDown={e => { if (e.key === "Escape") setOpen(false) }}>
    <Brand />
    <nav id="navigation" className={open ? "open" : ""} onClick={() => setOpen(false)}>
      <a href="#services">Services</a><a href="#open-source">Open source</a><a href="#about">About</a>
    </nav>
    <Button variant="outline" asChild><a href={github}>GitHub <ArrowUpRight /></a></Button>
    <Button variant="icon" className="mobile" aria-expanded={open} aria-controls="navigation" aria-label="Menu" onClick={() => setOpen(!open)}>
      {open ? <X /> : <Menu />}
    </Button>
  </header>
}

function App() {
  return <div id="home">
    <Header />
    <main>
      <section className="hero">
        <div className="intro">
          <div className="label">Sahytrex Technologies</div>
          <h1>Engineering<br />tomorrow<span>.</span></h1>
          <p>We build software products, intelligent applications and cloud platforms for teams bringing new ideas to life.</p>
          <div className="actions">
            <Button asChild><a href="#services">Explore services <ArrowDown /></a></Button>
            <Button variant="outline" asChild><a href="#open-source"><CodeXml /> Open source</a></Button>
          </div>
        </div>
        <Field />
      </section>
      <section id="services">
        <div className="label">Our expertise</div>
        <h2>What we build<span>.</span></h2>
        <div className="cards">
          {services.map(([Icon,title,summary,body]) =>
            <Detail key={title} title={title} trigger={<button className="glass card">
              <Icon size={32} strokeWidth={1.5} /><Plus className="plus" size={20} />
              <strong>{title}</strong>{summary}
            </button>}>{body}</Detail>)}
        </div>
      </section>
      <section id="open-source" className="glass">
        <div className="label">Open source</div>
        <h2>Building in public<span>.</span></h2>
        <p>Our first Node.js modules are in development. Each will have its own repository, runnable examples and an independent release cycle under the @sahytrex scope.</p>
        <div className="actions">
          <Button asChild><a href="https://github.com/orgs/Sahytrex/repositories">View repositories <ArrowUpRight /></a></Button>
          <Button asChild variant="outline"><a href="https://www.npmjs.com/org/sahytrex">Visit npm <ArrowUpRight /></a></Button>
        </div>
      </section>
      <section id="about">
        <div className="label">About Sahytrex</div>
        <h2>Engineering Tomorrow<br/>Through Technology<span>.</span></h2>
        <p>Sahytrex Technologies is a software company working across product design, engineering and operations. We help businesses turn ideas into digital products, from the first prototype to a production release.</p>
      </section>
    </main>
    <footer><Brand /><a href="#home">Back to top <ArrowUp size={16} /></a></footer>
  </div>
}

createRoot(document.getElementById("root")).render(<App />)
