"use client";

import { useState } from "react";
import Preloader from "@/components/preloader/Preloader";
import NotchNavbar from "@/components/navigation/NotchNavbar";
import AmbientGlow from "@/components/ui/AmbientGlow";
import EdgeBlur from "@/components/ui/EdgeBlur";
import HeroText from "@/components/hero/HeroText";
import CenterpieceArtwork from "@/components/hero/CenterpieceArtwork";
import FallingPetals from "@/components/hero/FallingPetals";
import PullCordToggle from "@/components/ui/PullCordToggle";
import AntiInspectProtection from "@/components/ui/AntiInspectProtection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import ExtraProjectsSection from "@/components/sections/ExtraProjectsSection";
import OpenSourceSection from "@/components/sections/OpenSourceSection";
import GitHubContributionGraph from "@/components/activity/GitHubContributionGraph";
import SignatureSection from "@/components/sections/SignatureSection";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  const [sliderProgress, setSliderProgress] = useState(0.5);

  return (
    <main className="relative min-h-screen bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-250 selection:bg-blue-500/20">
      {/* Creation of Adam ASCII-to-Realistic Intro Preloader */}
      <Preloader />

      {/* Anti-Inspect & Asset Protection Shield */}
      <AntiInspectProtection />

      {/* Ceiling Hanging Pull-Cord Theme Switcher (FeralUI / Verlet Physics) */}
      <PullCordToggle />

      {/* Apple Notch Navbar (Flush top, inverted wings, ultra-compact) */}
      <NotchNavbar />

      {/* Full-Viewport Falling Botanical Petals (Rose, Marigold, Jasmine) across the entire website */}
      <FallingPetals progress={sliderProgress} />

      {/* Progressive Multi-Layer Frosted Edge Blur (Top & Bottom Viewport Bokeh on Scroll) */}
      <EdgeBlur edge="top" />
      <EdgeBlur edge="bottom" />

      {/* Ambient Blue Edge Glow (Subtle atmosphere) */}
      <AmbientGlow />

      {/* Section 1: Hero Text with DevTools [Width × Height] Inspector Box */}
      <HeroText />

      {/* Section 2: Centerpiece Artwork with Feathered Dither Vignette & Day ↔ Night Scrub Slider */}
      <CenterpieceArtwork onProgressChange={setSliderProgress} />

      {/* Section 3: 2-Column Projects Showcase */}
      <ProjectsSection />

      {/* Section 4: GitHub Contribution Heatmap Grid (Dakshx07) */}
      <GitHubContributionGraph username="Dakshx07" />

      {/* Section 5: Extra Projects Showcase ("More from me") with GSAP Floating Previews */}
      <ExtraProjectsSection />

      {/* Section 6: Open Source Contributions with Animated Progress Line & Emerald Blob */}
      <OpenSourceSection />

      {/* Section 6: Handwritten Calligraphic Signature Animation */}
      <SignatureSection />

      {/* Section 7: Bayer Dither Earth Horizon & Satellite Scene */}
      <FooterSection />
    </main>
  );
}
