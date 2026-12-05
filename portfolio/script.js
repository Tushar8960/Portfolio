const userName = "Tushar";
let age = 20;
let isStudent = true;

console.log(userName);
console.log(age);
console.log(isStudent);

const skills = ["HTML", "CSS", "javascript", "react"];

// console.log(skills);
// console.log(skills.length);
// skills.push("react");
// console.log(skills);
// console.log(skills.includes("react"));
// skills.pop();
// console.log(skills.includes("react"));

skills.forEach((skill) => {
  console.log("Skill:", skill);
});

const upper = skills.map((skill) => skill.toUpperCase());

console.log(upper);
console.log(skills);

const newSkills = skills.map((skill) => skill + "✔️");
console.log(newSkills);

const nums = [100, 2, 3, 4, 5];
console.log(nums);
const newNums = nums.map((num) => num * 10);
console.log(newNums);

const projects = [
  { title: "energy sense", type: "iot" },
  { title: "portfolio", type: "web" },
  { title: "Smart classroom", type: "iot" },
];

const iotProjects = projects.filter((p) => p.type === "iot");
console.log(iotProjects);

const reduced = nums.reduce((sum, n) => sum * n, 1);
console.log("total : " + reduced);

const maximum = nums.reduce((max, n) => {
  console.log(max, n);
  return max + n;
}, 0);
console.log(maximum);

const project = {
  title: "energy sense",
  type: "iot",
  year: 2026,
  isLive: false,
};

const { title: t, year: y } = project;
console.log(t);
console.log(y);
