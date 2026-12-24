import { createRoot } from "react-dom/client"
import { useState } from "react"
import { ArrowDown, ArrowUpRight, ArrowUp, Menu, X, CodeXml, BrainCircuit, Cloud, Plus, Download } from "lucide-react"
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
        <div>
          <div className="label">Open source · Beta</div>
          <h2>@sahytrex<span>/</span>qrcode</h2>
          <p>Generate QR codes, read existing images and convert between PNG and SVG in Node.js or the browser. Check print dimensions at your chosen DPI before sending a design to print.</p>
          <pre className="glass"><code>{`const qr = qrCode({ scale: 12, dpi: 300 })
  .payload("https://github.com/Sahytrex")

const { output, metric } = await qr.svg()`}</code></pre>
          <div className="actions">
            <Button asChild><a href="https://sahytrex-demos.vercel.app/modules/qrcode">Try the playground <ArrowUpRight /></a></Button>
            <Button asChild variant="outline"><a href="https://www.npmjs.com/package/@sahytrex/qrcode">View on npm <ArrowUpRight /></a></Button>
          </div>
        </div>
        <figure>
          <img src="/sahytrex-qr.svg" width="222" height="222" alt="QR code linking to Sahytrex on GitHub" />
          <figcaption>
            <a href={github}>Scan to visit Sahytrex on GitHub <ArrowUpRight size={15} /></a>
            <small>444 × 444 px · 37.6 mm at 300 DPI</small>
          </figcaption>
          <div className="actions">
            {["SVG", "PNG"].map(format =>
              <Button key={format} asChild variant="outline">
                <a download href={"/sahytrex-qr." + format.toLowerCase()} aria-label={"Download " + format + " sample"}><Download /> {format}</a>
              </Button>
            )}
          </div>
        </figure>
      </section>
      <section id="about">
        <div className="label">About Sahytrex</div>
        <h2>Engineering Tomorrow<br/>Through Technology<span>.</span></h2>
        <p>Sahytrex Technologies is an independent software project focused on open-source tools and reusable libraries. Each package has a browser playground where you can explore its API before installing it.</p>
      </section>
    </main>
    <footer><Brand /><a href="#home">Back to top <ArrowUp size={16} /></a></footer>
  </div>
}

createRoot(document.getElementById("root")).render(<App />)
