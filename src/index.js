export const project = {
  slug: "document-analysis-workflow",
  title: "Document Analysis Workflow",
  description: "File upload and analysis workflow tracking application.",
  features: [
  "File upload",
  "Analysis creation",
  "Step management",
  "Status refresh",
  "Duration calculation",
  "Result download"
  ]
};

export function summarizeProject() {
  return `${project.title}: ${project.features.length} planned features`;
}
