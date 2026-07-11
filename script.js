const roadmap = {
  "August 2026": {
    physics: ["Unit & Dimensions", "Vectors", "Kinematics", "Laws of Motion & Friction", "Work, Energy & Power"],
    maths: ["Basic Maths", "Logarithms", "Quadratic Equations", "Sequences & Series", "Limits, Continuity & Differentiability"]
  },
  "September 2026": {
    physics: ["Center of Mass & Collision", "Rotational Dynamics", "Gravitation"],
    maths: ["Differentiation & Applications of Derivatives", "Indefinite Integration", "Definite Integration", "Area Under Curve", "Differential Equations"]
  },
  "October 2026": {
    physics: ["SHM", "Waves / Sound Waves", "Properties of Matter", "Fluid Mechanics", "Thermodynamics", "Kinetic Theory of Gases"],
    maths: ["Matrices & Determinants", "Complex Numbers", "Permutations & Combinations", "Binomial Theorem"]
  },
  "November 2026": {
    physics: ["Electrostatics & Gauss Law", "Current Electricity & Capacitance", "Magnetic Effects of Current & Magnetism"],
    maths: ["Straight Lines & Circles", "Conic Sections", "Probability"]
  },
  "December 2026": {
    physics: ["EMI", "Alternating Current", "Ray Optics", "Wave Optics", "Modern Physics", "Semiconductor Devices"],
    maths: ["Vector Algebra", "3D Geometry", "Functions", "Inverse Trigonometric Functions"]
  }
};

const state = JSON.parse(localStorage.getItem("jeeTrackerV1")) || {
  doneChapters: {},
  dailyLogs: [],
  mockLogs: []
};

const els = {
  monthSelect: document.getElementById("monthSelect"),
  physicsChapters: document.getElementById("physicsChapters"),
  mathChapters: document.getElementById("mathChapters"),
  overallPercent: document.getElementById("overallPercent"),
  overallRing: document.getElementById("overallRing"),
  daysLeft: document.getElementById("daysLeft"),
  chaptersDone: document.getElementById("chaptersDone"),
  dppDone: document.getElementById("dppDone"),
  pyqDone: document.getElementById("pyqDone"),
  testsDone
