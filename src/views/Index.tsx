"use client";

import { useEffect } from "react";
import { useLocation } from "@/lib/router";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PartsShelfField from "@/components/hero/PartsShelfField";
import BlueAsciiField from "@/components/hero/BlueAsciiField";
import BlueprintField from "@/components/hero/BlueprintField";
import { HERO_DESIGN } from "@/components/hero/heroDesign";
import PanelReveal, { PanelClip } from "@/components/motion/PanelReveal";
import TrustedBy from "@/components/TrustedBy";
import { lazySection } from "@/components/LazySection";
import type { HomeBlogPost } from "@/components/BlogSection";

// Styles of the sections below, up front: loaded with a section's code, they would arrive after its server HTML
// and change its height while the reader scrolls.
import "@/components/slides/slides.css";
import "@/components/iso/iso.css";
import "@/components/figures/bench/bench.css";
import "@/components/workflow-tour.css";

// Below the fold: in the server HTML, hydrated as the reader gets near (see LazySection)
const DemoVideo = lazySection("DemoVideo", () => import("@/components/DemoVideo"));
const ScrollLifecycleSection = lazySection("ScrollLifecycleSection", () => import("@/components/ScrollLifecycleSection"));
const OpenPlanSlides = lazySection("OpenPlanSlides", () => import("@/components/slides/OpenPlanSlides"));
const Features = lazySection("Features", () => import("@/components/Features"));
const Industries = lazySection("Industries", () => import("@/components/Industries"));
const Pricing = lazySection("Pricing", () => import("@/components/Pricing"));
const FAQ = lazySection("FAQ", () => import("@/components/FAQ"));
const BlogSection = lazySection("BlogSection", () => import("@/components/BlogSection"));
const GetStarted = lazySection("GetStarted", () => import("@/components/GetStarted"));
const PreFooterCTA = lazySection("PreFooterCTA", () => import("@/components/PreFooterCTA"));
const Footer = lazySection("Footer", () => import("@/components/Footer"));

const NO_POSTS: HomeBlogPost[] = [];

const Index = ({ posts = NO_POSTS }: { posts?: HomeBlogPost[] }) => {
  const { hash } = useLocation();

  useEffect(() => {
    const sectionId = hash.replace(/^#/, "");

    if (sectionId) {
      const scrollToSection = () => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return true;
        }
        return false;
      };
      const delays = [0, 50, 200, 400, 800, 1500];
      const timeouts = delays.map((ms) => setTimeout(() => scrollToSection(), ms));
      return () => timeouts.forEach(clearTimeout);
    }

    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };

    scrollToTop();

    const handleLoad = () => {
      scrollToTop();
    };

    const timeoutId = setTimeout(() => scrollToTop(), 0);
    const timeoutId2 = setTimeout(() => scrollToTop(), 50);
    const timeoutId3 = setTimeout(() => scrollToTop(), 200);

    let loadListenerAdded = false;

    if (document.readyState === "complete") {
      scrollToTop();
    } else {
      window.addEventListener("load", handleLoad);
      loadListenerAdded = true;
    }

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(timeoutId2);
      clearTimeout(timeoutId3);

      if (loadListenerAdded) {
        window.removeEventListener("load", handleLoad);
      }
    };
  }, [hash]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0A0A0B' }}>
      <Navigation />
      <main>
      {/* Hero → panel that opens over the pinned hero background: "How to get started" comes second */}
      <PanelReveal
        background={
          HERO_DESIGN === "shelf" ? (
            <PartsShelfField className="absolute inset-0 h-full w-full" />
          ) : HERO_DESIGN === "blueprint" ? (
            <BlueprintField className="absolute inset-0 h-full w-full" />
          ) : (
            <BlueAsciiField className="absolute inset-0 h-full w-full" />
          )
        }
        hero={<Hero background={false} />}
        clip={false}
      >
        <TrustedBy />
        <GetStarted />
      </PanelReveal>
      <DemoVideo />
      <ScrollLifecycleSection />
      <OpenPlanSlides />
      <PanelClip className="bg-white">
        <Features />
        <Industries />
        <Pricing />
        <FAQ />
        <BlogSection posts={posts} />
      </PanelClip>
      <PreFooterCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
