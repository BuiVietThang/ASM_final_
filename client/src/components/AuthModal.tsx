import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Mail,
  Lock,
  User,
  ArrowRight,
  Phone,
  ShieldCheck,
  Briefcase,
  UserCircle,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { authService } from "../services/api";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "login" | "register";
}

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = "login",
}: AuthModalProps) {
  const { login } = useAuth();
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [userType, setUserType] = useState<"buyer" | "agent">("buyer");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setIsSuccess(false);
      setIsLoading(false);
      setError(null);
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    }
  }, [isOpen, initialMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === "register" && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);

    try {
      if (mode === "register") {
        const response = await authService.register({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          role: userType,
        });

        if (response && response.success) {
          setIsSuccess(true);
          setTimeout(() => {
            setIsSuccess(false);
            setMode("login");
            setFormData((prev) => ({
              ...prev,
              password: "",
              confirmPassword: "",
            }));
          }, 2000);
        } else {
          setError(response?.message || "Registration failed");
        }
      } else {
        const response = await authService.login({
          email: formData.email,
          password: formData.password,
        });

        if (response && response.success && response.token && response.user) {
          login(response.token, response.user);
          setIsSuccess(true);
          setTimeout(() => {
            onClose();
          }, 2000);
        } else {
          setError(response?.message || "Login failed");
        }
      }
    } catch (err: any) {
      console.error("Auth error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "An error occurred. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={`relative w-full ${
              mode === "register" ? "max-w-2xl" : "max-w-md"
            } bg-white rounded-[32px] shadow-2xl overflow-hidden transition-all duration-500`}
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors z-10"
            >
              <X size={20} className="text-slate-500" />
            </button>

            <div className="flex flex-col md:flex-row h-full">
              {mode === "register" && (
                <div className="hidden md:flex md:w-1/3 bg-primary p-10 flex-col justify-between text-white relative overflow-hidden">
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold font-serif mb-4 text-accent">
                      Join Us
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Create an account to save properties, get personalized
                      alerts, and connect with expert agents.
                    </p>
                  </div>
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center gap-3 text-xs text-slate-300">
                      <ShieldCheck size={16} className="text-accent" />
                      Verified Properties
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-300">
                      <Briefcase size={16} className="text-accent" />
                      Expert Consultation
                    </div>
                  </div>
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
                </div>
              )}

              <div
                className={`flex-1 p-8 md:p-10 ${
                  mode === "register" ? "bg-white" : ""
                }`}
              >
                <AnimatePresence mode="wait">
                  {isSuccess ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
                    >
                      <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle2 size={48} />
                      </div>
                      <h2 className="text-3xl font-bold text-primary font-serif">
                        {mode === "login"
                          ? "Welcome Back!"
                          : "Account Created!"}
                      </h2>
                      <p className="text-slate-500 max-w-[280px]">
                        {mode === "login"
                          ? "You have successfully signed in to your account."
                          : "Your account has been created successfully. Please login with your credentials to continue."}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-primary font-serif mb-2">
                          {mode === "login" ? "Welcome Back" : "Create Account"}
                        </h2>
                        <p className="text-slate-500">
                          {mode === "login"
                            ? "Enter your details to access your account"
                            : "Fill in the information to get started"}
                        </p>
                      </div>

                      {mode === "register" && (
                        <div className="flex gap-4 mb-8 bg-slate-50 p-1 rounded-2xl">
                          <button
                            type="button"
                            onClick={() => setUserType("buyer")}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all ${
                              userType === "buyer"
                                ? "bg-white text-primary shadow-sm"
                                : "text-slate-500 hover:text-primary"
                            }`}
                          >
                            <UserCircle size={18} />
                            Buyer/Investor
                          </button>
                          <button
                            type="button"
                            onClick={() => setUserType("agent")}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all ${
                              userType === "agent"
                                ? "bg-white text-primary shadow-sm"
                                : "text-slate-500 hover:text-primary"
                            }`}
                          >
                            <Briefcase size={18} />
                            Real Estate Agent
                          </button>
                        </div>
                      )}

                      {error && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-center gap-3 text-sm font-medium mb-6 border border-red-100"
                        >
                          <AlertCircle size={18} />
                          {error}
                        </motion.div>
                      )}

                      <form className="space-y-4" onSubmit={handleSubmit}>
                        {mode === "register" ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-sm font-semibold text-slate-700 ml-1">
                                Full Name
                              </label>
                              <div className="relative">
                                <User
                                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                  size={18}
                                />
                                <input
                                  required
                                  type="text"
                                  placeholder="John Doe"
                                  value={formData.fullName}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      fullName: e.target.value,
                                    })
                                  }
                                  className="w-full pl-12 pr-6 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                />
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-sm font-semibold text-slate-700 ml-1">
                                Phone Number
                              </label>
                              <div className="relative">
                                <Phone
                                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                  size={18}
                                />
                                <input
                                  required
                                  type="tel"
                                  placeholder="+84 788 431 446"
                                  value={formData.phone}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      phone: e.target.value,
                                    })
                                  }
                                  className="w-full pl-12 pr-6 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                />
                              </div>
                            </div>
                            <div className="space-y-1 md:col-span-2">
                              <label className="text-sm font-semibold text-slate-700 ml-1">
                                Email Address
                              </label>
                              <div className="relative">
                                <Mail
                                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                  size={18}
                                />
                                <input
                                  required
                                  type="email"
                                  placeholder="your@email.com"
                                  value={formData.email}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      email: e.target.value,
                                    })
                                  }
                                  className="w-full pl-12 pr-6 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                />
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-sm font-semibold text-slate-700 ml-1">
                                Password
                              </label>
                              <div className="relative">
                                <Lock
                                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                  size={18}
                                />
                                <input
                                  required
                                  type="password"
                                  placeholder="••••••••"
                                  value={formData.password}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      password: e.target.value,
                                    })
                                  }
                                  className="w-full pl-12 pr-6 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                />
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-sm font-semibold text-slate-700 ml-1">
                                Confirm Password
                              </label>
                              <div className="relative">
                                <Lock
                                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                  size={18}
                                />
                                <input
                                  required
                                  type="password"
                                  placeholder="••••••••"
                                  value={formData.confirmPassword}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      confirmPassword: e.target.value,
                                    })
                                  }
                                  className="w-full pl-12 pr-6 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                />
                              </div>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="space-y-1">
                              <label className="text-sm font-semibold text-slate-700 ml-1">
                                Email Address
                              </label>
                              <div className="relative">
                                <Mail
                                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                  size={18}
                                />
                                <input
                                  required
                                  type="email"
                                  placeholder="your@email.com"
                                  value={formData.email}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      email: e.target.value,
                                    })
                                  }
                                  className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-sm font-semibold text-slate-700 ml-1">
                                Password
                              </label>
                              <div className="relative">
                                <Lock
                                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                  size={18}
                                />
                                <input
                                  required
                                  type="password"
                                  placeholder="••••••••"
                                  value={formData.password}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      password: e.target.value,
                                    })
                                  }
                                  className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                />
                              </div>
                            </div>
                          </>
                        )}

                        {mode === "login" ? (
                          <div className="flex items-center justify-between px-1">
                            <label className="flex items-center gap-2 cursor-pointer group">
                              <input
                                type="checkbox"
                                className="w-4 h-4 rounded border-slate-300 text-accent focus:ring-accent"
                              />
                              <span className="text-sm text-slate-500 group-hover:text-slate-700 transition-colors">
                                Remember me
                              </span>
                            </label>
                            <button
                              type="button"
                              className="text-sm font-semibold text-accent hover:underline"
                            >
                              Forgot password?
                            </button>
                          </div>
                        ) : (
                          <div className="px-1">
                            <label className="flex items-start gap-2 cursor-pointer group">
                              <input
                                required
                                type="checkbox"
                                className="w-4 h-4 mt-1 rounded border-slate-300 text-accent focus:ring-accent"
                              />
                              <span className="text-sm text-slate-500 group-hover:text-slate-700 transition-colors">
                                I agree to the{" "}
                                <button
                                  type="button"
                                  className="text-accent font-bold"
                                >
                                  Terms of Service
                                </button>{" "}
                                and{" "}
                                <button
                                  type="button"
                                  className="text-accent font-bold"
                                >
                                  Privacy Policy
                                </button>
                              </span>
                            </label>
                          </div>
                        )}

                        <button
                          disabled={isLoading}
                          className="w-full bg-primary text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 mt-6 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                          {isLoading ? (
                            <Loader2 className="animate-spin" size={20} />
                          ) : (
                            <>
                              {mode === "login"
                                ? "Sign In to Account"
                                : "Create My Account"}
                              <ArrowRight size={18} />
                            </>
                          )}
                        </button>
                      </form>

                      <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                        <p className="text-slate-500 text-sm">
                          {mode === "login"
                            ? "Don't have an account?"
                            : "Already have an account?"}{" "}
                          <button
                            type="button"
                            onClick={() =>
                              setMode(mode === "login" ? "register" : "login")
                            }
                            className="text-accent font-bold hover:underline"
                          >
                            {mode === "login" ? "Register Now" : "Login Here"}
                          </button>
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
