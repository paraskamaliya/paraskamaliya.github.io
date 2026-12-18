"use client";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Preloader from "@/components/Preloader";
import Landing from "@/components/Landing";
import Description from "@/components/Description";
import Projects from "@/components/Projects";
import GitHubActivity from "@/components/GitHubActivity";
import SlidingImages from "@/components/SlidingImages";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      window.scrollTo(0, 0);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main>
      <AnimatePresence mode="wait">{isLoading && <Preloader />}</AnimatePresence>
      <Landing entering={isLoading} />
      <Description />
      <Projects />
      <GitHubActivity />
      <SlidingImages />
      <ContactSection />
    </main>
  );
}
