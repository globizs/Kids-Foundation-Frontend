export const stageLabels = [
  "Foundational Stage (Age 3-8, Pre-Nursery to Class 2)",
  "Preparatory Stage (Age 8-11, Class 3-5)",
  "Middle Stage (Age 11-14, Class 6-8)",
  "Secondary Stage (Class 9-12)",
];

export function stageLabel(title: string) {
  const name = title.split("(")[0].trim().toLowerCase()
    .replace(/ (stage|school)$/, "").replace(/^foundation$/, "foundational");
  return stageLabels.find(label => label.toLowerCase().startsWith(name + " stage ")) ?? title;
}
