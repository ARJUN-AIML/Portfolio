#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CONTENT_PATH = path.join(ROOT, "content.json");
const PUBLIC_DIR = path.join(ROOT, "public");

function loadContent() {
  const raw = fs.readFileSync(CONTENT_PATH, "utf8");
  return JSON.parse(raw);
}

function saveContent(data) {
  fs.writeFileSync(CONTENT_PATH, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

function validateContent(data) {
  const requiredKeys = [
    "profile",
    "heroTags",
    "aboutParagraphs",
    "aboutBadges",
    "internships",
    "featuredProject",
    "projects",
    "skillGroups",
    "marqueeTools",
    "education",
    "certifications",
    "achievements",
  ];
  const errors = [];

  for (const key of requiredKeys) {
    if (!(key in data)) errors.push(`Missing top-level key: ${key}`);
  }

  if (data.profile) {
    for (const field of ["name", "email", "githubUrl", "resumeDocxPath"]) {
      if (!data.profile[field]) errors.push(`profile.${field} must not be empty`);
    }
    const docxFile = path.join(
      PUBLIC_DIR,
      String(data.profile.resumeDocxPath || "").replace(/^\/+/, "")
    );
    if (!fs.existsSync(docxFile)) {
      errors.push(`Resume file missing at public${data.profile.resumeDocxPath}`);
    }
  }

  if (Array.isArray(data.internships)) {
    data.internships.forEach((item, idx) => {
      if (!item.role || !item.organization || !Array.isArray(item.highlights)) {
        errors.push(`internships[${idx}] is missing role, organization, or highlights`);
      }
    });
  }

  if (Array.isArray(data.projects)) {
    data.projects.forEach((item, idx) => {
      if (!item.title || !item.url || !Array.isArray(item.tags)) {
        errors.push(`projects[${idx}] is missing title, url, or tags`);
      }
    });
  }

  if (Array.isArray(data.skillGroups)) {
    data.skillGroups.forEach((grp, idx) => {
      if (!grp.label || !Array.isArray(grp.items)) {
        errors.push(`skillGroups[${idx}] is missing label or items`);
      }
    });
  }

  return errors;
}

if (process.argv.includes("--check")) {
  const data = loadContent();
  const errors = validateContent(data);
  if (errors.length > 0) {
    console.error("content.json validation failed:\n- " + errors.join("\n- "));
    process.exit(1);
  }
  console.log(
    `content.json OK (${data.skillGroups.reduce((s, g) => s + g.items.length, 0)} skills, ${data.internships.length} internships, ${data.projects.length + 1} projects).`
  );
  process.exit(0);
}

async function runInteractive() {
  const rl = createInterface({ input, output });
  try {
    while (true) {
      const data = loadContent();
      console.log("\n=== Portfolio Content Manager (content.json) ===");
      console.log("1. Add skill");
      console.log("2. Remove skill");
      console.log("3. Add internship");
      console.log("4. Remove internship");
      console.log("5. Add project");
      console.log("6. Remove project");
      console.log("7. Add certification");
      console.log("8. Replace resume .docx file");
      console.log("9. Validate content.json & exit");
      console.log("0. Exit");

      const choice = (await rl.question("\nSelect option: ")).trim();
      if (choice === "0") break;

      if (choice === "1") {
        data.skillGroups.forEach((g, i) => console.log(`  [${i}] ${g.label}`));
        const idx = Number(await rl.question("Group index: "));
        const group = data.skillGroups[idx];
        if (!group) {
          console.log("Invalid group index.");
          continue;
        }
        const skill = (await rl.question("New skill name: ")).trim();
        if (skill && !group.items.includes(skill)) {
          group.items.push(skill);
          saveContent(data);
          console.log(`Added "${skill}" to ${group.label}.`);
        }
      } else if (choice === "2") {
        data.skillGroups.forEach((g, i) =>
          console.log(`  [${i}] ${g.label} (${g.items.length} skills)`)
        );
        const idx = Number(await rl.question("Group index: "));
        const group = data.skillGroups[idx];
        if (!group) {
          console.log("Invalid group index.");
          continue;
        }
        group.items.forEach((s, i) => console.log(`  [${i}] ${s}`));
        const sIdx = Number(await rl.question("Skill index to remove: "));
        if (sIdx >= 0 && sIdx < group.items.length) {
          const [removed] = group.items.splice(sIdx, 1);
          saveContent(data);
          console.log(`Removed "${removed}".`);
        }
      } else if (choice === "3") {
        const role = (await rl.question("Role title (e.g. AI Engineering Intern): ")).trim();
        const organization = (await rl.question("Company / Organization: ")).trim();
        const badge = (await rl.question("Badge text (Company · Duration · Month Year): ")).trim();
        const resumeMeta = (await rl.question("Resume right-side meta (e.g. Remote · May 2027): ")).trim();
        const bullet = (await rl.question("Key achievement bullet: ")).trim();
        if (role && organization && bullet) {
          data.internships.unshift({
            role,
            organization,
            badge: badge || organization,
            resumeMeta: resumeMeta || "",
            highlights: [bullet],
          });
          saveContent(data);
          console.log(`Added internship "${role}" at top.`);
        }
      } else if (choice === "4") {
        data.internships.forEach((item, i) => console.log(`  [${i}] ${item.role} — ${item.organization}`));
        const idx = Number(await rl.question("Index to remove: "));
        if (idx >= 0 && idx < data.internships.length) {
          const [removed] = data.internships.splice(idx, 1);
          saveContent(data);
          console.log(`Removed "${removed.role}".`);
        }
      } else if (choice === "5") {
        const title = (await rl.question("Project title: ")).trim();
        const year = (await rl.question("Year (e.g. 2026): ")).trim() || "2026";
        const tagsRaw = (await rl.question("Tags (comma-separated): ")).trim();
        const tags = tagsRaw.split(",").map((t) => t.trim()).filter(Boolean);
        const description = (await rl.question("Short description: ")).trim();
        const url = (await rl.question("GitHub URL: ")).trim() || data.profile.githubUrl;
        const liveUrl = (await rl.question("Live URL (optional, press Enter to skip): ")).trim();
        const bullet = (await rl.question("Resume bullet point: ")).trim() || description;
        if (title && description) {
          const entry = {
            title,
            year,
            tags,
            stackLine: tags.join(" · "),
            description,
            url,
            impact: `↗ ${year}`,
            colSpan: 2,
            rowSpan: 1,
            resumeBullets: [bullet],
          };
          if (liveUrl) entry.liveUrl = liveUrl;
          data.projects.unshift(entry);
          saveContent(data);
          console.log(`Added project "${title}".`);
        }
      } else if (choice === "6") {
        data.projects.forEach((p, i) => console.log(`  [${i}] ${p.title}`));
        const idx = Number(await rl.question("Project index to remove: "));
        if (idx >= 0 && idx < data.projects.length) {
          const [removed] = data.projects.splice(idx, 1);
          saveContent(data);
          console.log(`Removed "${removed.title}".`);
        }
      } else if (choice === "7") {
        const cert = (await rl.question("Certification (e.g. AWS SAA — AWS, Dec 2026): ")).trim();
        if (cert) {
          data.certifications.unshift(cert);
          saveContent(data);
          console.log(`Added "${cert}".`);
        }
      } else if (choice === "8") {
        const srcPath = (await rl.question("Path to new .docx file: ")).trim().replace(/^"|"$/g, "");
        if (!fs.existsSync(srcPath)) {
          console.log("File not found:", srcPath);
          continue;
        }
        const targetRel = String(data.profile.resumeDocxPath || "/Arjun-S-Resume.docx").replace(/^\/+/, "");
        fs.copyFileSync(srcPath, path.join(PUBLIC_DIR, targetRel));
        console.log(`Updated public/${targetRel}.`);
      } else if (choice === "9") {
        const errors = validateContent(data);
        if (errors.length > 0) {
          console.error("Validation errors:\n- " + errors.join("\n- "));
        } else {
          console.log("content.json is valid!");
          break;
        }
      }
    }
  } finally {
    rl.close();
  }
}

runInteractive();
