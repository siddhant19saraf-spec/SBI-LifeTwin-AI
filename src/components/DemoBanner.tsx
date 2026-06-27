"use client";

import { useState } from "react";
import { Play, StepForward, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DemoBannerProps {
  onStartDemo?: () => void;
}

const demoSteps = [
  "Salary Credited",
  "AI Analysis",
  "Goal Detection",
  "AI Recommendation",
  "Customer Approval",
  "Investment Executed",
  "Twin Learns",
];

export function DemoBanner({ onStartDemo }: DemoBannerProps) {
  const [isDemoActive, setIsDemoActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const handleStartDemo = () => {
    setIsDemoActive(true);
    setCurrentStep(1);
    onStartDemo?.();
  };

  const handleNextStep = () => {
    if (currentStep < demoSteps.length) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setIsDemoActive(false);
    setCurrentStep(0);
  };

  return (
    <div
      className={cn(
        "sticky top-16 z-40 w-full transition-all duration-300",
        isDemoActive ? "bg-navy/95 backdrop-blur-xl" : "bg-navy/80 backdrop-blur-md"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2.5">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sbi/20 text-sbi border border-sbi/30">
              Demo Mode
            </span>
            {isDemoActive && (
              <span className="text-sm text-white/60">
                Step {currentStep} of {demoSteps.length}:{" "}
                <span className="text-white font-medium">
                  {demoSteps[currentStep - 1]}
                </span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {!isDemoActive ? (
              <Button
                size="sm"
                onClick={handleStartDemo}
                className="bg-gradient-to-r from-gold to-gold-light text-navy font-semibold hover:from-gold-light hover:to-gold shadow-lg shadow-gold/25"
              >
                <Play className="w-4 h-4 mr-1.5" />
                Start Demo
              </Button>
            ) : (
              <>
                {currentStep <= demoSteps.length && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleNextStep}
                    disabled={currentStep === demoSteps.length}
                    className="text-white/70 hover:text-white hover:bg-white/10"
                  >
                    <StepForward className="w-4 h-4 mr-1.5" />
                    Next Step
                  </Button>
                )}
                {currentStep > demoSteps.length && (
                  <Button
                    size="sm"
                    onClick={handleReset}
                    className="bg-gradient-to-r from-gold to-gold-light text-navy font-semibold"
                  >
                    Replay Demo
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleReset}
                  className="text-white/50 hover:text-white hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default DemoBanner;
