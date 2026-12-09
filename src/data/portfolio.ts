export const profile = {
  name: "Sai Saketh Nagavalli",
  email: "saisakethnagavalli@gmail.com",
  location: "Delray Beach, Florida",
  github: "https://github.com/SaiSakethN",
  linkedin: "https://www.linkedin.com/in/sai-saketh-nagavalli/",
  resume: "/resume/Sai_Saketh_Nagavalli_Resume.pdf",
  intro:
    "I build generative AI assistants and predictive models, from retrieval over governed data to demand forecasting and churn prediction.",
};
export const experience = [
  {
    "company": "Databricks",
    "role": "Data Scientist, Gen AI",
    "dates": "Jan 2026 — Present",
    "number": "01",
    "summary": "Governed analytics, retrieval and production GenAI.",
    "points": [
      "Built a natural-language analytics assistant for governed Delta Lake data. Indexed 2M+ documentation chunks with Databricks Vector Search, FAISS and Hugging Face sentence-transformers, reaching 92% answer accuracy.",
      "Fine-tuned Llama 3 with LoRA in PyTorch, reducing hallucinated SQL by 41% on a held-out evaluation set.",
      "Built MCP servers and orchestrated multi-step query planning with LangChain and LangGraph.",
      "Shipped FastAPI services using AWS Bedrock, Docker CI/CD, MLflow and automated evaluation gates, shortening release cycles from days to hours.",
      "Reduced average response cost by 28% while keeping p95 latency below 3 seconds."
    ],
    "tags": [
      "RAG",
      "Databricks",
      "PyTorch",
      "LoRA",
      "MCP",
      "LangGraph",
      "MLflow"
    ]
  },
  {
    "company": "Informative Web Solutions",
    "role": "Data Scientist",
    "dates": "Feb 2022 — Jul 2024",
    "number": "02",
    "summary": "Demand forecasting and experimentation for a delivery and mobility marketplace.",
    "points": [
      "Traced peak-hour cancellations to gaps in courier supply and built an XGBoost demand forecast using PostgreSQL features. Cancellations fell from above 12% to 7%.",
      "Built a Snowflake feature pipeline with nightly Airflow refreshes to make forecasting training sets reproducible.",
      "Modeled courier ETAs with TensorFlow, reducing mean error from 9 to 4 minutes, and used Monte Carlo simulations to stress-test surge pricing.",
      "Evaluated pricing changes with A/B testing and causal inference, reporting the results in Power BI and Tableau."
    ],
    "tags": [
      "XGBoost",
      "PostgreSQL",
      "Snowflake",
      "Airflow",
      "TensorFlow",
      "A/B testing"
    ]
  },
  {
    "company": "Vivma Software Inc.",
    "role": "Junior Data Scientist (Freelance)",
    "dates": "Aug 2021 — Jan 2022",
    "number": "03",
    "summary": "Churn modeling for an enterprise B2B SaaS product.",
    "points": [
      "Prepared subscription and usage data for 400K+ accounts and analyzed engagement signals using pandas, R and SciPy.",
      "Built a logistic-regression churn classifier that reached 0.84 ROC-AUC and flagged at-risk accounts a quarter before renewal.",
      "Shared reproducible Python notebooks in Git that helped inform the production model’s feature set."
    ],
    "tags": [
      "Python",
      "R",
      "pandas",
      "SciPy",
      "Scikit-learn",
      "Git"
    ]
  }
];

export const skills = [
  {
    "title": "Programming & data engineering",
    "icon": "data",
    "items": [
      "Python",
      "R",
      "SQL",
      "PostgreSQL",
      "PySpark",
      "Delta Lake",
      "Snowflake",
      "dbt",
      "Airflow"
    ]
  },
  {
    "title": "Generative AI & LLMs",
    "icon": "ai",
    "items": [
      "RAG",
      "Transformers",
      "Hugging Face",
      "LangChain",
      "LangGraph",
      "MCP",
      "Databricks Vector Search",
      "FAISS",
      "Prompt engineering",
      "LoRA"
    ]
  },
  {
    "title": "Machine learning & statistics",
    "icon": "model",
    "items": [
      "Scikit-learn",
      "XGBoost",
      "Time-series forecasting",
      "Feature engineering",
      "Hypothesis testing",
      "Monte Carlo simulation"
    ]
  },
  {
    "title": "Deep learning & scientific Python",
    "icon": "nlp",
    "items": [
      "PyTorch",
      "TensorFlow",
      "pandas",
      "NumPy",
      "SciPy",
      "Matplotlib",
      "Seaborn"
    ]
  },
  {
    "title": "Cloud, APIs & MLOps",
    "icon": "cloud",
    "items": [
      "AWS Bedrock",
      "Databricks",
      "MLflow",
      "Docker",
      "Kubernetes",
      "FastAPI",
      "Flask",
      "REST APIs",
      "Microservices",
      "CI/CD",
      "Git"
    ]
  },
  {
    "title": "Experimentation & visualization",
    "icon": "analytics",
    "items": [
      "A/B testing",
      "Causal inference",
      "Power BI",
      "Tableau"
    ]
  }
];

export type Project = {
  id: string; title: string; category: string; company: string;
  summary: string; metric: string; metricLabel: string; tags: string[];
  problem: string; approach: string[]; workflow: string[]; outcome: string;
  scope: string; status: string; github: string; demo?: string;
  image: string; documentation: string; lastVerified: string;
};
export { default as projects } from "./projects.json";
export const certifications = [
  ["AWS Academy Data Analytics", "AWS Academy"],
  ["AWS Academy Cloud Foundations", "AWS Academy"],
  ["PCAP — Programming Essentials in Python", "Cisco Networking Academy"],
  ["Data Analysis with Python", "freeCodeCamp"],
  ["Data Analytics Virtual Internship", "EduSkills Foundation"],
];

export function gmailCompose(subject = "", body = "") {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: profile.email,
  });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}
