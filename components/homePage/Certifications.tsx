"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

interface Certification {
  id: string;
  name: string;
  logo: string;
  description: string;
}

const CERTIFICATIONS: Certification[] = [
  {
    id: "brcgs",
    name: "BRCGS",
    logo: "/certification/brcgs.png",
    description:
      "Global standard for food safety, quality and operational controls.",
  },
  {
    id: "halal",
    name: "Halal",
    logo: "/certification/halal.png",
    description:
      "Produced and handled in line with Halal requirements at every step.",
  },
  {
    id: "kosher",
    name: "Kosher",
    logo: "/certification/kosher.png",
    description:
      "Certified Kosher, meeting strict ingredient and process standards.",
  },
];

const Certification = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cert-animate",
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-lightGreen py-14 sm:py-24 lg:py-30">
      <div className="max-margin">
        {/* Heading */}
        <div className="flex flex-col items-start gap-4">
          <h2 className="cert-animate max-w-3xl text-left text-3xl font-medium leading-tight text-darkbrown md:text-5xl">
            Certified quality you can trust
          </h2>
          <p className="cert-animate max-w-lg text-left text-base text-charcoal/70">
            Our certifications reflect our commitment to quality, safety, and
            trusted products.
          </p>
        </div>

        {/* Certification cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="cert-animate group flex flex-col items-center rounded-3xl border border-vgreen/15 bg-white p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-vgreen/50 hover:shadow-[0_18px_40px_-18px_rgba(103,149,80,0.45)]"
            >
              {/* Logo plate */}
              <div className="flex h-36 w-full items-center justify-center rounded-2xl bg-lightGreen ring-1 ring-vgreen/10 transition-colors duration-300 group-hover:bg-vgreen/10">
                <Image
                  width={300}
                  height={300}
                  src={cert.logo}
                  alt={`${cert.name} certification logo`}
                  className="h-24 w-24 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Name */}
              <h3 className="mt-6 text-xl font-semibold text-darkbrown md:text-2xl">
                {cert.name}
              </h3>
              <span className="mt-2 h-0.5 w-8 rounded-full bg-goldenvgbrown transition-all duration-300 group-hover:w-14" />

              {/* Description */}
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-charcoal/70">
                {cert.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certification;
