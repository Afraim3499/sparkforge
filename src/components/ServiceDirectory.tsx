"use client";

import { motion } from "framer-motion";
import { allServices } from "@/constants/services";
import SectionHeading from "./SectionHeading";
import Link from "next/link";

export default function ServiceDirectory() {
  return (
    <section className="py-20 sm:py-28 bg-primary-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Full Directory"
          title="Complete Service"
          highlight="Directory"
          subtitle="Everything you need to build, grow, and scale your digital presence — all under one roof."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {allServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link 
                  href={`/services/${service.slug}`}
                  className="group flex items-start gap-4 p-5 rounded-xl border border-transparent hover:border-white/5 hover:bg-white/5 transition-all duration-300 cursor-pointer h-full"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                    <Icon className="h-5 w-5 text-accent/70 group-hover:text-accent transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-white group-hover:text-accent transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-txt-light text-sm mt-1 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}

          {/* AI Bridge Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <Link 
              href="/ai"
              className="group flex items-start gap-4 p-5 rounded-xl border border-accent/20 bg-accent/5 hover:bg-accent/10 transition-all duration-300 cursor-pointer h-full"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                <span className="text-xl">✨</span>
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold text-white group-hover:text-accent transition-colors">
                  Proprietary AI Labs
                </h3>
                <p className="text-txt-light text-sm mt-1 leading-relaxed">
                  Explore our advanced agentic intelligence and voice automation hub.
                </p>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
