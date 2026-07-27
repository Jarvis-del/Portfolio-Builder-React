// src/components/EditPanel.jsx
import { AnimatePresence, motion } from "framer-motion";
import { SECTION_FORM_MAP } from "./forms/SectionForms.jsx";

const SECTION_LABEL = {
  hero: "Hero section",
  about: "About",
  contact: "Contact & socials",
  skills: "Skills",
  projects: "Projects",
  experience: "Experience",
  education: "Education",
  testimonials: "Testimonials"
};

export default function EditPanel({ section, data, onChange, onClose }) {
  const FormComponent = section ? SECTION_FORM_MAP[section] : null;

  return (
    <AnimatePresence>
      {section ? (
        <>
          <motion.div
            className="edit-overlay open"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="edit-panel open"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div className="edit-panel-head">
              <h3>Edit — {SECTION_LABEL[section]}</h3>
              <button className="btn-icon" onClick={onClose}>✕</button>
            </div>
            <div className="edit-panel-body">
              {FormComponent ? <FormComponent data={data} set={onChange} /> : null}
            </div>
            <div className="edit-panel-foot">
              <button className="btn btn-ghost" onClick={onClose}>Done</button>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
