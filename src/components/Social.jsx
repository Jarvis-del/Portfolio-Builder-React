// src/components/Social.jsx
export default function Social({ data: d }) {
  const links = [];
  if (d.github) links.push(["GitHub", d.github]);
  if (d.linkedin) links.push(["LinkedIn", d.linkedin]);
  if (d.leetcode) links.push(["LeetCode", d.leetcode]);
  if (d.twitter) links.push(["Twitter", d.twitter]);
  if (d.website) links.push(["Website", d.website]);
  if (d.email) links.push(["Email", "mailto:" + d.email]);

  return (
    <div className="pf-social-row">
      {links.map(([label, href]) => (
        <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer">
          {label}
        </a>
      ))}
    </div>
  );
}
