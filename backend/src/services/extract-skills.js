const skillsList = [
  "JavaScript",
  "TypeScript",
  "React",
  "React Native",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "NestJS",
  "AWS",
  "Docker",
  "Kubernetes",
  "Git",
  "GitHub",
  "HTML",
  "CSS",
  "Tailwind",
  "Redux",
  "REST API",
];

const normalize = (value = "") => value.toLowerCase().replace(/[^a-z0-9]+/g, "");

const extractSkills = (text = "") => {
  const normalizedText = normalize(text);

  return skillsList.filter((skill) => normalizedText.includes(normalize(skill)));
};

export default extractSkills;