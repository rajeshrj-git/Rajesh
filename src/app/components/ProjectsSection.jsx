"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Github } from "lucide-react";

const projectsData = [
  {
    id: 1,
    title: "Intelligent LLM Chatbot with RAG",
    description: "End-to-end AI chatbot using LangChain, ChromaDB, and OpenAI LLMs with semantic search over 10,000+ document chunks at <500ms retrieval latency.",
    image: "/images/projects/1.png",
    category: "ai",
    technologies: ["LangChain", "ChromaDB", "OpenAI", "FastAPI", "Docker"],
    gitUrl: "https://github.com/rajeshrj-git",
    featured: true
  },
  {
    id: 2,
    title: "Botmaster Web Application",
    description: "Migrated a monolithic desktop app to a scalable Django web platform supporting 200+ concurrent users with RESTful APIs and PostgreSQL backend.",
    image: "/images/projects/2.jpg",
    category: "backend",
    technologies: ["Django", "PostgreSQL", "REST APIs", "Python", "Docker"],
    gitUrl: "https://github.com/rajeshrj-git",
    featured: true
  },
  {
    id: 3,
    title: "FastAPI Backend Services",
    description: "Scalable FastAPI microservices with async programming, Redis caching, JWT auth, and Docker containerization following REST best practices.",
    image: "/images/projects/3.png",
    category: "backend",
    technologies: ["FastAPI", "Python", "Redis", "Docker", "PostgreSQL"],
    gitUrl: "https://github.com/rajeshrj-git"
  },
  {
    id: 4,
    title: "RAG Pipeline System",
    description: "Full RAG pipeline implementation (ingestion, chunking, embedding, vector storage, response synthesis) improving answer accuracy over vanilla LLM by 40%.",
    image: "/images/projects/4.png",
    category: "ai",
    technologies: ["Python", "LangChain", "ChromaDB", "OpenAI", "FastAPI"],
    gitUrl: "https://github.com/rajeshrj-git"
  },
];

const categories = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI / ML" },
  { id: "backend", label: "Backend / APIs" }
];

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = projectsData.filter(
    (project) => activeCategory === "all" || project.category === activeCategory
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="projects" className="py-20 px-4 md:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-green-500">Projects</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A showcase of my work spanning web development, artificial intelligence, and machine learning projects.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-lg text-lg font-medium transition-all duration-300 ${activeCategory === category.id
                ? "bg-green-500 text-white"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                layout
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="rounded-lg overflow-hidden group hover:shadow-lg transition-all duration-300 border border-gray-800" style={{ backgroundColor: 'rgb(24 25 30)' }}>
                  <div className="relative overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {project.featured && (
                      <span className="absolute top-3 left-3 bg-yellow-500/90 text-black px-3 py-1 rounded-lg text-sm font-medium shadow-sm">
                        Featured
                      </span>
                    )}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <a
                        href={project.gitUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-black px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-500 hover:text-white transition-colors duration-300"
                      >
                        <Github className="w-5 h-5" />
                        View Code
                      </a>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-2 flex items-center justify-between">
                      {project.title}
                      <a
                        href={project.gitUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-green-500 transition-colors duration-300"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    </h3>
                    <p className={`text-gray-400 mb-4 ${project.id > 2 ? 'line-clamp-2 h-[48px]' : ''}`}>
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-800 text-gray-300 rounded-lg text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>


      </div>
    </section>
  );
};

export default ProjectsSection;
