'use client';

import React, { useEffect, useState } from 'react';
import { ScrollProgressBar } from '@/components/landing/ScrollProgressBar';
import { LandingNav } from '@/components/landing/LandingNav';
import { MobileStickyCta } from '@/components/landing/MobileStickyCta';
import { HeroSection } from '@/components/landing/HeroSection';
import { ProofStrip } from '@/components/landing/ProofStrip';
import { UseCaseSelector } from '@/components/landing/UseCaseSelector';
import { ProductWalkthrough } from '@/components/landing/ProductWalkthrough';
import { ApprovalFirewallExplainer } from '@/components/landing/ApprovalFirewallExplainer';
import { IntegrationsSection } from '@/components/landing/IntegrationsSection';
import { PlatformPrimitives } from '@/components/landing/PlatformPrimitives';
import { InteractiveWorkflowTemplates } from '@/components/landing/InteractiveWorkflowTemplates';
import { WhyQwentonComparison } from '@/components/landing/WhyQwentonComparison';
import { TrustCenterSection } from '@/components/landing/TrustCenterSection';
import { AudienceSolutions } from '@/components/landing/AudienceSolutions';
import { FirstTenMinutesOnboarding } from '@/components/landing/FirstTenMinutesOnboarding';
import { PricingSection } from '@/components/landing/PricingSection';
import { FaqAccordion } from '@/components/landing/FaqAccordion';
import { FinalCtaSection } from '@/components/landing/FinalCtaSection';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { CommandPalette } from '@/components/landing/CommandPalette';
import type { CockpitScenarioId } from '@/components/landing/cockpit-data';

export default function LandingPage() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeScenario, setActiveScenario] = useState<CockpitScenarioId>('proposal');

  // Global Cmd+K / Ctrl+K shortcut for interactive Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col selection:bg-primary-light selection:text-primary-deep">
      <ScrollProgressBar />

      {/* 1. Global Navigation */}
      <LandingNav onOpenCommandPalette={() => setCommandOpen(true)} />

      <main className="flex-1 flex flex-col">
        {/* 2. Hero Section with Lazy-Loaded 6-Stage 3D Workflow Cockpit */}
        <HeroSection
          scenarioId={activeScenario}
          onScenarioChange={setActiveScenario}
        />

        {/* 3. Factual Proof Strip */}
        <ProofStrip />

        {/* 4. Use-Case Selector */}
        <UseCaseSelector />

        {/* 5. Product Walkthrough */}
        <ProductWalkthrough />

        {/* 6. High-Contrast Approval Firewall Explainer */}
        <ApprovalFirewallExplainer />

        {/* 7. Integrations Capability Matrix */}
        <IntegrationsSection />

        {/* 8. Four Platform Primitives & Interactive Product Studio */}
        <PlatformPrimitives />

        {/* 9. Interactive Workflow Templates */}
        <InteractiveWorkflowTemplates />

        {/* 10. Why Qwenton Comparison Table */}
        <WhyQwentonComparison />

        {/* 11. Governance and Trust Center */}
        <TrustCenterSection />

        {/* 12. Audience Solutions */}
        <AudienceSolutions />

        {/* 13. First 10 Minutes Onboarding */}
        <FirstTenMinutesOnboarding />

        {/* 14. Transparent Pricing Tiers */}
        <PricingSection />

        {/* 15. Frequently Asked Questions */}
        <FaqAccordion />

        {/* 16. Final Conversion CTA */}
        <FinalCtaSection />
      </main>

      {/* 17. Semantic Footer */}
      <LandingFooter />

      {/* Mobile Sticky Bottom CTA */}
      <MobileStickyCta />

      {/* Cmd+K Quick Command Palette */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectScenario={(id) => setActiveScenario(id)}
      />
    </div>
  );
}
