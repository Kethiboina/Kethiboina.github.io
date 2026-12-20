/**
 * Original resume data extracted verbatim from Sunil Kethiboina's uploaded PDF.
 * Stored separately so users can customize via the built-in Profile Editor (localStorage)
 * and reset cleanly back to the exact original resume at any time.
 */
window.DEFAULT_RESUME_DATA = {
  profile: {
    name: "Sunil Kethiboina",
    initials: "SK",
    title: "Certified MuleSoft Developer",
    headline: "API Development · Integration · Mule Runtime 4.x",
    bio: "Certified MuleSoft Developer with hands-on experience in API development, integration, deployment, and unit testing. Proficient in consuming REST and SOAP services over HTTP/HTTPS protocols using the MuleSoft Anypoint Platform.",
    location: "Andhra Pradesh, Nellore",
    phone: "+91 9700025955",
    email: "Kethiboinasunil@gmail.com",
    linkedin: "",
    github: "",
    availability: "Available for MuleSoft Developer opportunities"
  },
  experience: [],
  certification: {
    name: "MuleSoft Certified Developer – Level 1 (Mule 4)",
    shortName: "MCD Level 1",
    issuer: "MuleSoft / Salesforce",
    version: "Mule 4",
    highlights: [
      "API development, integration, deployment & unit testing",
      "Anypoint Studio, API Designer, API Manager & CloudHub",
      "REST/SOAP services, Error Handling & DataWeave"
    ]
  },
  summary: [
    {
      id: "certified-dev",
      title: "Certified MuleSoft Developer",
      category: "platform",
      categoryLabel: "Platform & Governance",
      description:
        "Hands-on experience in API development, integration, deployment, and unit testing. Proficient in consuming REST and SOAP services over HTTP/HTTPS protocols using MuleSoft Anypoint Platform."
    },
    {
      id: "anypoint-platform",
      title: "MuleSoft Anypoint Platform",
      category: "platform",
      categoryLabel: "Platform & Governance",
      description:
        "Hands-on experience with Anypoint Studio, API Designer, API Manager, Connectors, and Exchange assets. Familiar with building and deploying basic APIs and integrations."
    },
    {
      id: "api-policies",
      title: "API Policies",
      category: "platform",
      categoryLabel: "Platform & Governance",
      description:
        "Applied policies in MuleSoft API Manager to enhance API security and compliance."
    },
    {
      id: "mule-components",
      title: "Mule Components",
      category: "flow",
      categoryLabel: "Flow & Components",
      description:
        "Experienced with Choice Router, Scatter-Gather, For Each, Parallel For Each, Async Flow, Transform Message, Try Catch Block, and Schedulers."
    },
    {
      id: "mule-connectors",
      title: "Mule Connectors",
      category: "connectors",
      categoryLabel: "Connectors & Messaging",
      description:
        "Hands-on experience with REST Connectors, Database connectors, Object Store, SOAP Consumer, and File connectors."
    },
    {
      id: "mq",
      title: "Anypoint MQ",
      category: "connectors",
      categoryLabel: "Connectors & Messaging",
      description:
        "Knowledge of Anypoint MQ for message queuing and asynchronous communication."
    },
    {
      id: "error-handling",
      title: "Error Handling",
      category: "flow",
      categoryLabel: "Flow & Components",
      description:
        "Strong knowledge in error handling and implementing robust error management strategies in MuleSoft."
    },
    {
      id: "process-flows",
      title: "Process Flows",
      category: "flow",
      categoryLabel: "Flow & Components",
      description:
        "Implemented flows and sub-flows for modular, maintainable integration logic."
    },
    {
      id: "raml",
      title: "RAML",
      category: "design",
      categoryLabel: "API Design & Transform",
      description:
        "Knowledge of RAML for designing and documenting APIs."
    },
    {
      id: "dataweave",
      title: "DataWeave",
      category: "design",
      categoryLabel: "API Design & Transform",
      description:
        "Entry-level experience in writing DataWeave scripts for data transformation and mapping."
    }
  ],
  skillGroups: [
    {
      id: "languages",
      category: "Languages & Frameworks",
      items: ["Core Java", "SQL"]
    },
    {
      id: "ides",
      category: "IDEs & Testing Tools",
      items: ["Anypoint Studio", "SQL Workbench", "Postman", "SOAP UI"]
    },
    {
      id: "integration",
      category: "Integration Tools & Platforms",
      items: ["MuleSoft Anypoint Platform", "CloudHub", "API Manager", "Runtime Manager", "API Designer", "Exchange"]
    },
    {
      id: "databases",
      category: "Databases",
      items: ["Oracle", "MySQL"]
    },
    {
      id: "servers",
      category: "Web / Application Servers",
      items: ["Mule Runtime 4.x"]
    },
    {
      id: "web",
      category: "Web Technologies & Services",
      items: ["JSON", "XML", "REST", "SOAP", "HTTP / HTTPS", "RAML", "DataWeave"]
    },
    {
      id: "components",
      category: "Mule Components",
      items: [
        "Choice Router",
        "Scatter-Gather",
        "For Each",
        "Parallel For Each",
        "Async Flow",
        "Transform Message",
        "Try Catch Block",
        "Schedulers",
        "Flows & Sub-flows"
      ]
    },
    {
      id: "connectors",
      category: "Mule Connectors & Messaging",
      items: [
        "REST Connectors",
        "Database Connector",
        "Object Store",
        "SOAP Consumer",
        "File Connector",
        "Anypoint MQ"
      ]
    }
  ],
  architectureStages: [
    {
      id: "client",
      step: "01",
      title: "Clients & Consumers",
      subtitle: "REST / SOAP over HTTP(S)",
      detail:
        "Consumes APIs and validates endpoints with Postman and SOAP UI over HTTP/HTTPS protocols using JSON and XML payloads.",
      tags: ["Postman", "SOAP UI", "REST", "SOAP", "HTTP/HTTPS"],
      relatedIds: ["certified-dev"]
    },
    {
      id: "gateway",
      step: "02",
      title: "API Manager & RAML",
      subtitle: "Design, Security & Policies",
      detail:
        "Designs and documents API specifications with RAML in API Designer, then applies API Manager policies to strengthen security and compliance.",
      tags: ["RAML", "API Designer", "API Manager", "API Policies", "Exchange"],
      relatedIds: ["anypoint-platform", "api-policies", "raml"]
    },
    {
      id: "flows",
      step: "03",
      title: "Mule Flows & Routing",
      subtitle: "Orchestration & DataWeave",
      detail:
        "Implements modular flows and sub-flows using Choice Router, Scatter-Gather, For Each, Parallel For Each, Async Flow, Schedulers, and DataWeave Transform Message.",
      tags: ["Choice Router", "Scatter-Gather", "For Each", "DataWeave", "Sub-flows"],
      relatedIds: ["mule-components", "process-flows", "dataweave"]
    },
    {
      id: "connectors",
      step: "04",
      title: "Connectors & MQ",
      subtitle: "Data, Files & Messaging",
      detail:
        "Integrates downstream systems using REST Connectors, Database connectors (Oracle, MySQL), Object Store, SOAP Consumer, File connectors, and Anypoint MQ.",
      tags: ["Database", "Oracle", "MySQL", "Object Store", "Anypoint MQ", "File"],
      relatedIds: ["mule-connectors", "mq"]
    },
    {
      id: "runtime",
      step: "05",
      title: "Resilience & CloudHub",
      subtitle: "Error Handling & Runtime 4.x",
      detail:
        "Applies Try Catch blocks and structured error handling strategies, deploying and managing Mule Runtime 4.x applications in CloudHub and Runtime Manager.",
      tags: ["Try Catch", "Error Handling", "CloudHub", "Runtime Manager", "Mule 4.x"],
      relatedIds: ["error-handling", "anypoint-platform"]
    }
  ],
  projects: [
    {
      id: "crud-mule-api",
      type: "Proof of Concept (POC)",
      title: "CRUD Operations in Mule API",
      summary: "Implemented CRUD operations in Mule API as part of a proof of concept (POC).",
      tags: ["Mule Runtime 4.x", "REST", "JSON", "Database Connector", "Error Handling", "Postman"],
      flowSteps: [
        { label: "HTTP Request", desc: "Exposes REST endpoints for Create, Read, Update, and Delete operations." },
        { label: "Validation & Routing", desc: "Routes operations across dedicated Mule flows/sub-flows." },
        { label: "Database Integration", desc: "Executes SQL operations against relational database storage." },
        { label: "Transform & Error Handling", desc: "Maps payloads into structured JSON responses with error handling." }
      ]
    },
    {
      id: "open-weather-api",
      type: "Proof of Concept (POC)",
      title: "Open Weather API Integration",
      summary: "Developed an API to integrate an open weather API as part of a proof of concept (POC).",
      tags: ["Anypoint Studio", "REST Connector", "HTTP/HTTPS", "JSON", "DataWeave", "API Testing"],
      flowSteps: [
        { label: "API Endpoint", desc: "Accepts client query requests over HTTP/HTTPS." },
        { label: "External REST Call", desc: "Consumes the Open Weather REST API via Mule HTTP/REST request." },
        { label: "DataWeave Mapping", desc: "Transforms external weather payload fields into clean response JSON." },
        { label: "Resilience & Verification", desc: "Applies error handling for failed requests and verifies with Postman." }
      ]
    }
  ],
  education: [
    {
      id: "mca",
      degree: "Master of Computer Applications (MCA)",
      institution: "Vikrama Simhapuri University, Nellore",
      short: "MCA",
      focus: "Postgraduate degree in Computer Applications"
    },
    {
      id: "bsc",
      degree: "Bachelor of Science in Statistics (BSc)",
      institution: "Vikrama Simhapuri University, Nellore",
      short: "BSc Statistics",
      focus: "Undergraduate degree in Statistics"
    }
  ]
};
