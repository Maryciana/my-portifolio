"use client";


import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "DataGirls Tanzania Team",
      role: "Community Leaders",
      content:
        "Maryciana demonstrated exceptional analytical skills in our LinkedIn Analytics project. Her ability to clean, analyze, and present data insights was impressive and professional.",
      rating: 5,
    },
    {
      name: "Project Colleague",
      role: "Software Development Team",
      content:
        "Working with Maryciana on sprint-based projects was a great experience. She's detail-oriented, collaborative, and always eager to learn new technologies.",
      rating: 5,
    },
    {
      name: "IT Support Supervisor",
      role: "Previous Manager",
      content:
        "Maryciana consistently provided excellent technical support to our users. Her troubleshooting skills and patient communication made her an invaluable team member.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-gray-900 mb-12 text-center"
        >
          Testimonials
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg hover:border-blue-200 transition-all relative"
            >
              <Quote className="w-10 h-10 text-blue-100 absolute top-4 right-4" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-blue-500 text-blue-500" />
                ))}
              </div>

              <p className="text-gray-600 mb-6 italic leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="border-t border-gray-200 pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-blue-600">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}