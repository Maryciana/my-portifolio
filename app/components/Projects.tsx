"use client";


import { BarChart3, TrendingUp, LineChart } from "lucide-react";
import { motion } from "framer-motion";

export function Projects() {
  const projects = [
    {
      title: "Sales Dashboard – South America (2022)",
      icon: BarChart3,
      tools: "Microsoft Excel",
      description:
        "Developed an interactive sales dashboard analyzing regional sales performance across South America.",
      contributions: [
        "Analyzed sales trends over time using line charts",
        "Visualized sales distribution by country using maps",
        "Built customer satisfaction analysis with radar charts",
        "Implemented slicers and conditional formatting for interactivity",
      ],
    },
    {
      title: "Bike Sales Dashboard",
      icon: TrendingUp,
      tools: "Microsoft Excel",
      description:
        "Created a data visualization project that transformed raw bike sales data into actionable insights.",
      contributions: [
        "Cleaned and prepared datasets for accuracy",
        "Modeled data for effective analysis",
        "Designed clear, impactful visualizations",
        "Identified key sales trends and business insights",
      ],
    },
    {
      title: "LinkedIn Analytics Analysis – DataGirls Tanzania",
      icon: LineChart,
      tools: "Microsoft Excel",
      description:
        "Analyzed LinkedIn performance data to generate insights for community growth.",
      contributions: [
        "Cleaned and analyzed social media analytics data",
        "Tracked post engagement and audience growth",
        "Identified content performance trends",
        "Delivered actionable insights for improving engagement strategy",
      ],
    },
  ];
  
  return (
    <section id="projects" className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-gray-900 mb-12 text-center"
        >
          Projects
        </motion.h2>
        
        <div className="grid md:grid-cols-1 gap-8">
          {projects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-md border border-gray-200 hover:shadow-xl hover:border-blue-200 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-blue-600 p-3 rounded-lg">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-blue-600 font-medium mb-3">Tools: {project.tools}</p>
                    <p className="text-gray-600 mb-4">{project.description}</p>
                    <div>
                      <p className="font-semibold text-gray-900 mb-2">Key Contributions:</p>
                      <ul className="space-y-1">
                        {project.contributions.map((contribution, contrIdx) => (
                          <li key={contrIdx} className="text-gray-600 flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            <span>{contribution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}