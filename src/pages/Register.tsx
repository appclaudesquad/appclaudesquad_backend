import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { NeuralBackground } from "@/components/backgrounds/NeuralBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonInput } from "@/components/ui/NeonInput";
import { NeonButton } from "@/components/ui/NeonButton";
import { Zap, User, Building, Cloud, ChevronRight, ChevronLeft, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

const steps = [
  { id: 1, title: "Account", icon: User },
  { id: 2, title: "Team", icon: Building },
  { id: 3, title: "Cloud", icon: Cloud },
];

const cloudRegions = [
  { id: "us-west", name: "US West", location: "Oregon", latency: "12ms" },
  { id: "us-east", name: "US East", location: "Virginia", latency: "18ms" },
  { id: "eu-west", name: "EU West", location: "Ireland", latency: "45ms" },
  { id: "ap-south", name: "Asia Pacific", location: "Singapore", latency: "85ms" },
];

const Register = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    organizationName: "",
    role: "",
    cloudRegion: "",
  });

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      if (formData.name) {
        await updateProfile(userCredential.user, {
          displayName: formData.name
        });
      }
      navigate("/dashboard");
    } catch (error) {
      console.error("Error registering:", error);
      alert("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const isStepValid = () => {
    if (currentStep === 1) {
      return formData.name && formData.email && formData.password;
    }
    if (currentStep === 2) {
      return formData.organizationName && formData.role;
    }
    if (currentStep === 3) {
      return formData.cloudRegion;
    }
    return false;
  };

  return (
    <div className="min-h-screen relative flex overflow-hidden bg-background">
      {/* Background Image - Clear & High Quality */}
      <div className="absolute inset-0 z-0">
        <img
          src="/signin_bg.png"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Left side - Visual */}
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-12 z-10">
        {/* Abstract 3D-style visual */}
        <div className="relative w-full max-w-lg aspect-square">
          {/* Concentric hexagons */}
          <div className="absolute inset-0 flex items-center justify-center">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="absolute border border-primary/60 shadow-[0_0_15px_rgba(234,179,8,0.2)] rotate-0 animate-float"
                style={{
                  width: `${i * 25}%`,
                  height: `${i * 25}%`,
                  animationDelay: `${i * 0.5}s`,
                  clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                }}
              />
            ))}
          </div>

          {/* Central glowing orb - Using Logo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <img src="/logo.png" alt="App Cloud Squad" className="w-64 h-64 object-contain filter drop-shadow-[0_0_25px_rgba(234,179,8,0.6)]" />
          </div>

          {/* Floating data points */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 rounded-full bg-white shadow-[0_0_15px_rgba(234,179,8,1)] animate-pulse"
              style={{
                top: `${15 + Math.random() * 70}%`,
                left: `${15 + Math.random() * 70}%`,
                animationDelay: `${i * 0.5}s`,
              }}
            />
          ))}
        </div>

        {/* Tagline */}
        <div className="absolute bottom-12 left-12 right-12 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-3 text-glow-cyan">
            Build the Future
          </h2>
          <p className="text-white/70 text-lg">
            Join thousands of teams deploying AI infrastructure at scale
          </p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 relative z-10">
        <div className="w-full max-w-md">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={cn(
                      "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300",
                      currentStep > step.id
                        ? "bg-primary border-primary text-black"
                        : currentStep === step.id
                          ? "border-primary bg-primary/20 text-white shadow-[0_0_15px_rgba(234,179,8,0.5)]"
                          : "border-white/20 text-white/60"
                    )}
                  >
                    {currentStep > step.id ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        "w-16 lg:w-24 h-0.5 mx-2 transition-all duration-300",
                        currentStep > step.id ? "bg-primary" : "bg-white/10"
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm">
              {steps.map((step) => (
                <span
                  key={step.id}
                  className={cn(
                    "transition-colors",
                    currentStep >= step.id ? "text-white" : "text-white/40"
                  )}
                >
                  {step.title}
                </span>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-2xl backdrop-blur-md bg-black/20 border border-white/10 shadow-2xl animate-fade-in">
            {/* Step 1: Account */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">
                    Create your account
                  </h2>
                  <p className="text-white/60 text-sm">
                    Start your journey with App Cloud Squad
                  </p>
                </div>

                <div className="group">
                  <label className="block text-xs uppercase text-slate-400 mb-2 font-medium tracking-wider group-focus-within:text-white transition-colors">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-primary transition-all placeholder:text-white/20 font-light"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className="group">
                  <label className="block text-xs uppercase text-slate-400 mb-2 font-medium tracking-wider group-focus-within:text-white transition-colors">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-primary transition-all placeholder:text-white/20 font-light"
                    placeholder="john@company.com"
                    required
                  />
                </div>

                <div className="group">
                  <label className="block text-xs uppercase text-slate-400 mb-2 font-medium tracking-wider group-focus-within:text-white transition-colors">
                    Password
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => updateField("password", e.target.value)}
                    className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-primary transition-all placeholder:text-white/20 font-light"
                    placeholder="••••••••••••"
                    required
                  />
                </div>
              </div>
            )}

            {/* Step 2: Team */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">
                    Team information
                  </h2>
                  <p className="text-white/60 text-sm">
                    Tell us about your organization
                  </p>
                </div>

                <div className="group">
                  <label className="block text-xs uppercase text-slate-400 mb-2 font-medium tracking-wider group-focus-within:text-white transition-colors">
                    Organization Name
                  </label>
                  <input
                    type="text"
                    value={formData.organizationName}
                    onChange={(e) => updateField("organizationName", e.target.value)}
                    className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-primary transition-all placeholder:text-white/20 font-light"
                    placeholder="Acme Corp"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase text-slate-400 font-medium tracking-wider">
                    Your Role
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {["Engineer", "Manager", "Executive", "Other"].map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => updateField("role", role)}
                        className={cn(
                          "px-4 py-3 rounded-lg border transition-all duration-300 text-sm font-medium",
                          formData.role === role
                            ? "border-primary bg-primary text-black font-bold shadow-[0_0_15px_rgba(234,179,8,0.3)]"
                            : "border-white/10 bg-white/5 text-white/70 hover:border-white/30 hover:bg-white/10"
                        )}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium">Enterprise Features</p>
                      <p className="text-xs text-white/50 mt-1">
                        Get SSO, advanced analytics, and dedicated support with Enterprise tier
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Cloud Setup */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">
                    Select cloud region
                  </h2>
                  <p className="text-white/60 text-sm">
                    Choose the primary region for your AI workloads
                  </p>
                </div>

                <div className="space-y-3">
                  {cloudRegions.map((region) => (
                    <button
                      key={region.id}
                      type="button"
                      onClick={() => updateField("cloudRegion", region.id)}
                      className={cn(
                        "w-full p-4 rounded-lg border transition-all duration-300 text-left",
                        "flex items-center justify-between",
                        formData.cloudRegion === region.id
                          ? "border-primary bg-primary/10 glow-cyan"
                          : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30"
                      )}
                    >
                      <div>
                        <p className="font-medium text-white">{region.name}</p>
                        <p className="text-sm text-white/50">{region.location}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-primary font-mono">{region.latency}</span>
                        {formData.cloudRegion === region.id && (
                          <Check className="w-5 h-5 text-primary" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex gap-3 mt-8">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-white hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
              )}

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!isStepValid()}
                  className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-bold h-12 rounded-lg hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  Continue
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isLoading || !isStepValid()}
                  className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-bold h-12 rounded-lg hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Creating account...
                    </span>
                  ) : (
                    "Launch Command Center"
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Sign in link */}
          <p className="text-center text-white/40 mt-6">
            Already have an account?{" "}
            <Link to="/signin" className="text-white hover:text-white/80 transition-colors font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
