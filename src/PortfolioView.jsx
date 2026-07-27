// src/PortfolioView.jsx
import { byId } from "./lib/templatesMeta.js";
import AuroraTemplate from "./templates/AuroraTemplate.jsx";
import BlueprintTemplate from "./templates/BlueprintTemplate.jsx";
import NocturneTemplate from "./templates/NocturneTemplate.jsx";
import CitrusTemplate from "./templates/CitrusTemplate.jsx";
import MonolithTemplate from "./templates/MonolithTemplate.jsx";
import LinenTemplate from "./templates/LinenTemplate.jsx";

const TEMPLATE_COMPONENTS = {
  aurora: AuroraTemplate,
  blueprint: BlueprintTemplate,
  nocturne: NocturneTemplate,
  citrus: CitrusTemplate,
  monolith: MonolithTemplate,
  linen: LinenTemplate
};

export default function PortfolioView({ data: d, template, mode, editMode = false, onEdit = () => {} }) {
  const meta = byId(template);
  const projects = (d.projects || []).filter((p) => p.title);
  const experience = (d.experience || []).filter((x) => x.role || x.company);
  const education = (d.education || []).filter((x) => x.degree || x.institution);
  const testimonials = (d.testimonials || []).filter((x) => x.quote);
  const skills = (d.skills || "").split(",").map((s) => s.trim()).filter(Boolean);

  const TemplateComponent = TEMPLATE_COMPONENTS[template] || AuroraTemplate;

  return (
    <div className="pf-root" data-template={template} data-mode={mode} data-edit-mode={editMode ? "1" : "0"}>
      <TemplateComponent
        data={d}
        meta={meta}
        editMode={editMode}
        onEdit={onEdit}
        projects={projects}
        experience={experience}
        education={education}
        testimonials={testimonials}
        skills={skills}
      />
    </div>
  );
}
