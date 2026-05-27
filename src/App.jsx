import { motion } from "motion/react";
import { GitBranch, Link, Mail, Download } from "lucide-react";

export default function Portfolio() {
  const skills = {
    backend: [
      "Python",
      "FastAPI",
      "Django",
      "Flask",
      "REST APIs",
      "Microservices",
    ],
    ai: [
      "AWS Bedrock",
      "Claude Sonnet",
      "Claude Haiku",
      "AI Workflow Automation",
      "RAG Workflows",
      "Prompt Engineering",
    ],
    automation: [
      "Celery",
      "Redis",
      "Selenium",
      "Playwright",
      "Scrapy",
      "RPA Automation",
    ],
    cloud: [
      "AWS Lambda",
      "Kinesis",
      "DynamoDB",
      "Docker",
      "Linux",
      "CI/CD",
    ],
  };

  const experiences = [
    {
      company: "Stark Digital Media Services Pvt. Ltd.",
      role: "Software Engineer",
      duration: "Feb 2026 – Present",
      points: [
        "Built backend APIs and workflow automation systems using Python (FastAPI, Django).",
        "Developed AI-powered voice, SMS, email, and appointment management workflows.",
        "Integrated AWS Bedrock with Claude models for AI-assisted communication workflows.",
        "Implemented scalable queue-based processing using Celery and Redis.",
      ],
    },
    {
      company: "Sustainability Economics.ai",
      role: "Software Engineer",
      duration: "Jul 2023 – Sep 2025",
      points: [
        "Architected event-driven backend systems using AWS Kinesis, Lambda, FastAPI, and DynamoDB.",
        "Built distributed ingestion pipelines for high-volume industrial telemetry systems.",
        "Optimized API performance and backend scalability for production platforms.",
        "Developed analytics and monitoring workflows using Pandas and Plotly.",
      ],
    },
    {
      company: "NonStop.io Technologies",
      role: "Backend Developer",
      duration: "Oct 2022 – Jun 2023",
      points: [
        "Developed backend services and APIs using Django and Flask.",
        "Built workflow-driven analytics dashboards and automation pipelines.",
      ],
    },
  ];

  const projects = [
    {
      title: "Healthcare Voice-Agent Automation",
      description:
        "Built AI-assisted healthcare communication workflows using Retell AI and Twilio for appointment scheduling, reminder systems, and real-time voice handling.",
    },
    {
      title: "AI Workflow Automation Platform",
      description:
        "Engineered scalable backend workflow systems integrating AWS Bedrock and Claude models with Celery and Redis-based task processing.",
    },
    {
      title: "Green Energy Automation Platform",
      description:
        "Developed cloud-native telemetry ingestion and operational monitoring systems for renewable energy platforms.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-cyan-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm mb-6">
              Software Engineer • AI Automation • Backend Systems
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Suraj <span className="text-blue-400">Jangid</span>
            </h1>

            <p className="mt-6 text-lg text-gray-300 leading-relaxed max-w-2xl">
              Software Engineer with 3.5 years of experience building scalable
              backend systems, AI workflow automation platforms, healthcare
              voice-agent integrations, and cloud-native automation services.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:suraj97jangid6159@gmail.com"
                className="px-6 py-3 rounded-2xl bg-blue-500 hover:bg-blue-400 transition flex items-center gap-2"
              >
                <Mail size={18} />
                Contact Me
              </a>

              <a
                href="#projects"
                className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
              >
                View Projects
              </a>

              <a
                href="/resume.pdf"
                download
                className="px-6 py-3 rounded-2xl border border-blue-500 bg-blue-500/20 hover:bg-blue-500/30 transition flex items-center gap-2"
              >
                <Download size={18} />
                Download Resume
              </a>
            </div>

            {/* SOCIAL LINKS */}
            <div className="flex gap-5 mt-8">
              <a
                href="https://github.com/suraj97jangid6159"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
              >
                <GitBranch />
              </a>

              <a
                href="https://www.linkedin.com/in/suraj-jangid-375054170/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
              >
                <Link />
              </a>
            </div>
          </motion.div>

          {/* RIGHT SIDE CARDS */}
          <div className="grid grid-cols-2 gap-4">
            {[
              "AI Workflow Systems",
              "Healthcare Voice Agents",
              "Backend APIs",
              "AWS Bedrock",
              "Celery + Redis",
              "RPA Automation",
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm hover:scale-105 transition"
              >
                <h3 className="font-semibold text-lg">{item}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-3 gap-10">
          <div>
            <h2 className="text-4xl font-bold">About</h2>
          </div>

          <div className="lg:col-span-2 text-gray-300 text-lg leading-relaxed">
            Experienced in backend workflow orchestration, REST API
            development, AI-assisted automation systems, queue-based processing
            architectures, and scalable cloud-native services. Strong focus on
            production-grade engineering, workflow reliability, and operational
            scalability.
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-white/10">
        <h2 className="text-4xl font-bold mb-12">Technical Skills</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(skills).map(([key, values], idx) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-white/5 border border-white/10 p-6 hover:bg-white/10 transition"
            >
              <h3 className="text-xl font-semibold capitalize mb-4">
                {key}
              </h3>

              <div className="flex flex-wrap gap-2">
                {values.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-white/10">
        <h2 className="text-4xl font-bold mb-12">Experience</h2>

        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold">{exp.role}</h3>
                  <p className="text-blue-400">{exp.company}</p>
                </div>

                <div className="text-gray-400">{exp.duration}</div>
              </div>

              <ul className="space-y-3 text-gray-300">
                {exp.points.map((point, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-blue-400">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="max-w-7xl mx-auto px-6 py-20 border-t border-white/10"
      >
        <h2 className="text-4xl font-bold mb-12">
          Projects & Engineering Impact
        </h2>

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 p-8 hover:scale-[1.02] transition"
            >
              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-relaxed">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECT SCREENSHOTS */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-white/10">
        <h2 className="text-4xl font-bold mb-12">
          Project Snapshots
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "/project1.png",
            "/project2.png",
            "/project3.png",
          ].map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 hover:scale-[1.02] transition"
            >
              <img
                src={img}
                alt="Project Screenshot"
                className="w-full h-64 object-cover"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-gray-400">
          <div>
            © 2026 Suraj Jangid • Software Engineer
          </div>

          <div className="flex gap-6">
            <a
              href="mailto:suraj97jangid6159@gmail.com"
              className="hover:text-white transition"
            >
              Email
            </a>

            <a
              href="https://www.linkedin.com/in/suraj-jangid-375054170/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/suraj97jangid6159"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}