// Portfolio data for the chatbot
const portfolioData = {
  name: "Puviarasu S E",
  education: {
    current:
      "B.E Computer Science Engineering at Sri Eshwar College of Engineering",
    cgpa: "8.46 (Up to 2nd semester)",
    duration: "2024-2028",
    hsc: "82.4% from Vishwa Sishya Vidyodaya School (2023-2024)",
    sslc: "87.6% from Vishwa Sishya Vidyodaya School (2021-2022)",
  },
  projects: [
    {
      name: "E-commerce Website",
      year: "2024",
      description:
        "A user-friendly and responsive online shopping platform exclusively designed for men with full-stack implementation, login system, product catalog, cart, and order management.",
    },
    {
      name: "Inventory Management System",
      year: "2024",
      description:
        "A console-based C application for inventory management with CRUD operations and structured data handling.",
    },
    {
      name: "Recipe Recommender System",
      year: "2025",
      description:
        "A Python Django web application for South Indian cuisine discovery with MongoDB, Bootstrap, and advanced filtering capabilities.",
    },
  ],
  skills: {
    languages: ["C", "C++", "Python", "Java", "HTML", "CSS", "JavaScript"],
    frameworks: ["Django", "Node.js", "Express.js", "React.js", "SpringBoot"],
    databases: ["SQL", "MongoDB"],
    tools: ["Git", "GitHub", "Postman", "VS Code", "Canva", "PowerPoint", "Excel"],
    concepts: ["DSA", "OOP", "DBMS", "DAA", "CN"]
  },
  internship: {
    role: "Full Stack MERN Internship",
    year: "2025",
    description: "Developed and deployed a MERN-based web application with React frontend, Node.js/Express backend, MongoDB database, and JWT authentication. Managed API development, integration, and production deployment on Render.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Render"]
  },
  certifications: [
    "Introduction to C - IIT Bombay (2024)",
    "Introduction to C++ - IIT Bombay (2024)",
    "Java from Zero to First Job, Practical Guide, 2000+ examples - Udemy (2025)",
    "SQL Basic, Intermediate, Advanced Certificates - HackerRank (2025)",
    "Mastering Data Structures and Algorithms Using C and C++ - Udemy (2025)",
    "Java Foundations Explorer Badge - Oracle (2025)",
    "Top DBMS Interview Questions - CodeChef (2025)",
  ],
  coding: {
    leetcode: "250+ problems solved | 50 Days Badge 2025, 2026 | 100 Days Badge 2025",
    codechef: "640+ problems solved with Problem Solver Bronze Badge",
    skillrack: "1740+ problems solved with 28 certificates",
  },
  contact: {
    phone: "+91 6379886290",
    email: "puviarasu.se2024cse@sece.ac.in",
  },
};

// Chatbot responses
function getBotResponse(userInput) {
  const input = userInput.toLowerCase();

  // Greetings
  if (
    input.includes("hello") ||
    input.includes("hi") ||
    input.includes("hey")
  ) {
    return `Hello! I'm Puviarasu's portfolio assistant. I can help you learn about his education, projects, skills, certifications, and achievements. What would you like to know?`;
  }

  // Internship queries
  if (
    input.includes("internship") ||
    input.includes("experience") ||
    input.includes("mern") ||
    input.includes("work experience")
  ) {
    return `Puviarasu completed a ${portfolioData.internship.role} in ${portfolioData.internship.year}.\n\n${portfolioData.internship.description}\n\nTech Stack: ${portfolioData.internship.tech.join(", ")}`;
  }

  // Education queries
  if (
    input.includes("education") ||
    input.includes("college") ||
    input.includes("study") ||
    input.includes("cgpa")
  ) {
    return `Puviarasu is currently pursuing ${portfolioData.education.current} with a CGPA of ${portfolioData.education.cgpa} (${portfolioData.education.duration}). He completed HSC with ${portfolioData.education.hsc} and SSLC with ${portfolioData.education.sslc}.`;
  }

  // Projects queries
  if (
    input.includes("project") ||
    input.includes("work") ||
    input.includes("built")
  ) {
    let response = "Here are Puviarasu's key projects:\n\n";
    portfolioData.projects.forEach((project) => {
      response += `• ${project.name} (${project.year}): ${project.description}\n\n`;
    });
    return response;
  }

  // Skills queries
  if (
    input.includes("skill") ||
    input.includes("programming") ||
    input.includes("language") ||
    input.includes("technology")
  ) {
    return `Puviarasu's technical skills include:\n\n• Languages: ${portfolioData.skills.languages.join(", ")}\n• Frameworks: ${portfolioData.skills.frameworks.join(", ")}\n• Databases: ${portfolioData.skills.databases.join(", ")}\n• Tools: ${portfolioData.skills.tools.join(", ")}\n• Core Concepts: ${portfolioData.skills.concepts.join(", ")}`;

  // Certifications
  if (
    input.includes("certification") ||
    input.includes("certificate") ||
    input.includes("course")
  ) {
    let response = "Puviarasu's certifications:\n\n";
    portfolioData.certifications.forEach((cert) => {
      response += `• ${cert}\n`;
    });
    return response;
  }

  // Coding platforms
  if (
    input.includes("leetcode") ||
    input.includes("codechef") ||
    input.includes("skillrack") ||
    input.includes("coding") ||
    input.includes("problem")
  ) {
    return `Puviarasu's coding achievements:\n\n• LeetCode: ${portfolioData.coding.leetcode}\n• CodeChef: ${portfolioData.coding.codechef}\n• Skillrack: ${portfolioData.coding.skillrack}`;
  }

  // Contact information
  if (
    input.includes("contact") ||
    input.includes("phone") ||
    input.includes("email") ||
    input.includes("reach")
  ) {
    return `You can contact Puviarasu at:\n\n• Phone: ${portfolioData.contact.phone}\n• Email: ${portfolioData.contact.email}`;
  }

  // Experience/About
  if (
    input.includes("about") ||
    input.includes("who") ||
    input.includes("experience")
  ) {
    return `Puviarasu is a passionate Computer Science Engineering student at Sri Eshwar College of Engineering with a strong foundation in programming and web development. He enjoys solving complex problems and building innovative solutions. He has worked on multiple projects including e-commerce platforms, inventory management systems, and AI-powered applications.`;
  }

  // Default response
  return `I can help you learn about Puviarasu's:\n\n• Education and academic background\n• Projects and technical work\n• Programming skills and technologies\n• Certifications and courses\n• Coding platform achievements\n• Contact information\n\nWhat specific information would you like to know?`;
}

// DOM elements
const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotWindow = document.getElementById("chatbot-window");
const chatbotClose = document.getElementById("chatbot-close");
const chatbotMessages = document.getElementById("chatbot-messages");
const chatbotInput = document.getElementById("chatbot-input");
const chatbotSend = document.getElementById("chatbot-send");

// Event listeners
chatbotToggle.addEventListener("click", () => {
  chatbotWindow.style.display =
    chatbotWindow.style.display === "flex" ? "none" : "flex";
  if (
    chatbotWindow.style.display === "flex" &&
    chatbotMessages.children.length === 0
  ) {
    addMessage(
      "Hello! I'm Puviarasu's portfolio assistant. Ask me anything about his education, projects, skills, or achievements!",
      "bot"
    );
  }
});

chatbotClose.addEventListener("click", () => {
  chatbotWindow.style.display = "none";
});

chatbotSend.addEventListener("click", sendMessage);
chatbotInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});

// Functions
function addMessage(text, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${sender}-message`;
  messageDiv.textContent = text;
  chatbotMessages.appendChild(messageDiv);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function sendMessage() {
  const userMessage = chatbotInput.value.trim();
  if (userMessage) {
    addMessage(userMessage, "user");
    chatbotInput.value = "";

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = getBotResponse(userMessage);
      addMessage(botResponse, "bot");
    }, 500);
  }
}
