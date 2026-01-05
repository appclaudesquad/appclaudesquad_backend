import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { NeuralBackground } from "@/components/backgrounds/NeuralBackground";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonInput } from "@/components/ui/NeonInput";
import { NeonButton } from "@/components/ui/NeonButton";
import { Zap } from "lucide-react";
import { auth, googleProvider } from "@/lib/firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      await signInWithPopup(auth, googleProvider);
      navigate("/dashboard");
    } catch (error) {
      console.error("Error signing in with Google", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (error) {
      console.error("Error logging in:", error);
      alert("Failed to login. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-background">
      {/* Background Image - Clear & High Quality */}
      <div className="absolute inset-0 z-0">
        <img
          src="/signin_bg.png"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Minimal Login Container */}
      <div className="w-full max-w-md mx-4 relative z-10 p-8 rounded-2xl backdrop-blur-md bg-black/20 border border-white/10 shadow-2xl animate-fade-in">

        {/* Logo Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-32 h-32 mb-6">
            <img src="/logo.png" alt="App Cloud Squad" className="w-full h-full object-contain filter drop-shadow-2xl" />
          </div>
          <p className="text-muted-foreground/80 tracking-widest text-xs uppercase font-medium">
            Authorized Personnel Only
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-6">
            <div className="group">
              <label className="block text-xs uppercase text-slate-400 mb-2 font-medium tracking-wider group-focus-within:text-white transition-colors">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-primary transition-all placeholder:text-white/20 font-light"
                placeholder="Enter your email"
              />
            </div>

            <div className="group">
              <label className="block text-xs uppercase text-slate-400 mb-2 font-medium tracking-wider group-focus-within:text-white transition-colors">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-primary transition-all placeholder:text-white/20 font-light"
                placeholder="Enter your password"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-muted-foreground/80 cursor-pointer hover:text-foreground transition-colors">
              <input
                type="checkbox"
                className="w-3 h-3 rounded border-white/20 bg-transparent accent-primary"
              />
              Remember me
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white font-bold h-12 rounded-lg hover:bg-primary/90 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              "AUTHENTICATE"
            )}
            {!isLoading && <Zap className="w-4 h-4 ml-1 fill-white" />}
          </button>
        </form>

        {/* Minimal Footer */}
        <div className="mt-8 text-center space-y-4">
          <div className="flex items-center gap-4 text-xs text-muted-foreground/40">
            <div className="flex-1 h-px bg-white/5" />
            <span>OR</span>
            <div className="flex-1 h-px bg-white/5" />
          </div>

          <div className="flex justify-center gap-6 opacity-70 hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              disabled={isLoading}
            >
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .533 5.333.533 12S5.867 24 12.48 24c3.44 0 6.053-1.147 8.213-3.307C22.96 18.52 23.68 15.52 23.68 12.36c0-.853-.093-1.76-.267-2.56H12.48z" />
              </svg>
            </button>
          </div>

          <p className="text-xs text-muted-foreground/60">
            No access? <Link to="/register" className="text-white hover:underline hover:text-white/80 ml-1 font-semibold">Join the Squad</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
