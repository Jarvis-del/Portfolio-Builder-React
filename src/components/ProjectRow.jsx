// src/components/ProjectRow.jsx
import { motion } from "framer-motion";

export function ProjectRow({ project: p, index }) {
  return (
    <motion.div
      className="pf-project-row"
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
    >
      <div className="row-idx">{String(index + 1).padStart(2, "0")}</div>
      <div className="row-main">
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        {p.tech ? (
          <div className="pf-tech-row">
            {p.tech.split(",").map((t, j) => (t.trim() ? <span className="pf-tech-pill" key={j}>{t.trim()}</span> : null))}
          </div>
        ) : null}
      </div>
      <div className="row-links">
        {p.liveUrl ? <a className="primary" href={p.liveUrl} target="_blank" rel="noreferrer">Live ↗</a> : null}
        {p.githubUrl ? <a href={p.githubUrl} target="_blank" rel="noreferrer">Source ↗</a> : null}
      </div>
    </motion.div>
  );
}

export function ProjectNumbered({ project: p, index }) {
  return (
    <motion.div
      className="pf-project-numbered"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
    >
      <div className="pn-num">{String(index + 1).padStart(2, "0")}</div>
      <div className="pn-body">
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        {p.tech ? (
          <div className="pf-tech-row">
            {p.tech.split(",").map((t, j) => (t.trim() ? <span className="pf-tech-pill" key={j}>{t.trim()}</span> : null))}
          </div>
        ) : null}
        <div className="pf-project-links">
          {p.liveUrl ? <a className="primary" href={p.liveUrl} target="_blank" rel="noreferrer">Live Site ↗</a> : null}
          {p.githubUrl ? <a href={p.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a> : null}
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectManuscript({ project: p, index }) {
  return (
    <motion.div
      className="pf-project-manuscript"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
    >
      <h3>{p.title}</h3>
      {p.imageDataUrl ? (
        <div className="pf-project-manuscript-img" style={{ backgroundImage: `url(${p.imageDataUrl})` }} />
      ) : null}
      <p>{p.description}</p>
      {p.tech ? (
        <div className="pf-tech-row">
          {p.tech.split(",").map((t, j) => (t.trim() ? <span className="pf-tech-pill" key={j}>{t.trim()}</span> : null))}
        </div>
      ) : null}
      <div className="pf-project-links">
        {p.liveUrl ? <a className="primary" href={p.liveUrl} target="_blank" rel="noreferrer">Live Site ↗</a> : null}
        {p.githubUrl ? <a href={p.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a> : null}
      </div>
    </motion.div>
  );
}

export function ProjectStacked({ project: p, index }) {
  const reversed = index % 2 === 1;
  return (
    <motion.div
      className={"pf-project-stacked" + (reversed ? " reversed" : "")}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
    >
      {p.imageDataUrl ? (
        <div className="ps-visual ps-visual-img" style={{ backgroundImage: `url(${p.imageDataUrl})` }} />
      ) : (
        <div className="ps-visual" />
      )}
      <div className="ps-body">
        <div className="ps-index">Project {String(index + 1).padStart(2, "0")}</div>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        {p.tech ? (
          <div className="pf-tech-row">
            {p.tech.split(",").map((t, j) => (t.trim() ? <span className="pf-tech-pill" key={j}>{t.trim()}</span> : null))}
          </div>
        ) : null}
        <div className="pf-project-links">
          {p.liveUrl ? <a className="primary" href={p.liveUrl} target="_blank" rel="noreferrer">Live Site ↗</a> : null}
          {p.githubUrl ? <a href={p.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a> : null}
        </div>
      </div>
    </motion.div>
  );
}
