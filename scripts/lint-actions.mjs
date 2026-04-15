import fs from "node:fs";
import path from "node:path";
import { createLinter } from "actionlint";

const workflowsDir = ".github/workflows";

if (!fs.existsSync(workflowsDir)) {
  console.log("No workflows to lint");
  process.exit(0);
}

const linter = await createLinter();
const workflowFiles = fs
  .readdirSync(workflowsDir)
  .filter((file) => file.endsWith(".yml") || file.endsWith(".yaml"));

let hasErrors = false;

for (const file of workflowFiles) {
  const workflowPath = path.join(workflowsDir, file);
  const content = fs.readFileSync(workflowPath, "utf8");
  const results = linter(content, workflowPath);

  for (const issue of results) {
    hasErrors = true;
    console.error(
      `${issue.file}:${issue.line}:${issue.column} [${issue.kind}] ${issue.message}`
    );
  }
}

if (hasErrors) {
  process.exit(1);
}

console.log("No actionlint issues found");
