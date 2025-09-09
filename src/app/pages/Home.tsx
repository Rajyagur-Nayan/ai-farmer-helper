"use client";

import React, { useState, useEffect, FC, ReactNode } from "react";
import { motion, AnimatePresence, TargetAndTransition } from "framer-motion";
import {
  MessageSquare,
  Camera,
  DollarSign,
  Users,
  Home,
  Wheat,
  ChevronLeft,
  Leaf,
  TestTube2,
  Droplets,
  Wind,
  Scissors,
  Repeat,
  AlertCircle,
  SprayCan,
  Sun,
  Moon,
  Building,
  TrendingUp,
  CheckCircle,
  Search,
  ArrowUp,
  ArrowDown,
  Mic,
  MessageCircle,
  ThumbsUp,
  UploadCloud,
  Loader2,
} from "lucide-react";
import Image from "next/image";
import { vapi } from "@/lib/vapi.sdk";

// ✅ Event types (extended to include "error")
export type VapiEvent =
  | "call-start"
  | "call-end"
  | "speech-start"
  | "speech-end"
  | "message"
  | "error";

// ✅ Message type (matches your Agent component)
export interface VapiMessage {
  type: "transcript" | string; // could be other message types
  transcriptType?: "final" | "partial";
  role: "assistant" | "user" | "system";
  transcript?: string;
}

export type VapiCallback<T = any> = (data?: T) => void;

class Vapi {
  private _events: Record<VapiEvent, VapiCallback[]> = {
    "call-start": [],
    "call-end": [],
    "speech-start": [],
    "speech-end": [],
    message: [],
    error: [],
  };

  // ✅ Register event listener
  on<T = any>(event: VapiEvent, callback: VapiCallback<T>) {
    this._events[event].push(callback as VapiCallback);
    console.log(`VAPI: Registered event listener for '${event}'`);
  }

  // ✅ Remove event listener
  off<T = any>(event: VapiEvent, callback: VapiCallback<T>) {
    this._events[event] = this._events[event].filter((cb) => cb !== callback);
    console.log(`VAPI: Unregistered event listener for '${event}'`);
  }

  // ✅ Trigger event
  private _trigger<T = any>(event: VapiEvent, data?: T) {
    this._events[event].forEach((callback) => callback(data));
  }

  // ✅ Start simulation
  async start(token: string, config: Record<string, any>) {
    console.log("VAPI: Starting call...", { token, config });

    try {
      setTimeout(() => this._trigger("call-start"), 1000);
      setTimeout(() => this._trigger("speech-start"), 1500);
      setTimeout(
        () =>
          this._trigger("message", {
            type: "transcript",
            transcriptType: "final",
            role: "assistant",
            transcript: "Hello! How can I help you with your crops today?",
          } as VapiMessage),
        2500
      );
      setTimeout(() => this._trigger("speech-end"), 2500);

      setTimeout(() => this._trigger("speech-start"), 4000);
      setTimeout(
        () =>
          this._trigger("message", {
            type: "transcript",
            transcriptType: "final",
            role: "user",
            transcript: "My plants are looking sick.",
          } as VapiMessage),
        5000
      );
      setTimeout(() => this._trigger("speech-end"), 5000);
    } catch (err) {
      this._trigger("error", err as Error);
    }
  }

  // ✅ Stop simulation
  stop() {
    console.log("VAPI: Stopping call...");
    this._trigger("call-end");
  }
}

// ✅ Export singleton instance

// Mock 'cn' utility for combining class names
const cn = (...inputs: any) => {
  return inputs.filter(Boolean).join(" ");
};

// SECTION: Type Definitions for VAPI Call
export enum CallStatus {
  INACTIVE = "INACTIVE",
  ACTIVE = "ACTIVE",
  FINISHED = "FINISHED",
  CONNECTING = "CONNECTING",
}

interface SavedMessage {
  role: "user" | "system" | "assistant";
  content: string;
}

// SECTION: Type Definitions for App
type Screen = "home" | "diagnosis" | "schemes" | "prices" | "chat" | "forum";

interface QuickAccessButtonProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
  color: string;
  darkColor: string;
  delay: number;
  onClick: () => void;
}

interface TreatmentStepProps {
  icon: ReactNode;
  title: string;
  content: string;
  isInitiallyOpen?: boolean;
}

interface SchemeCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  eligibility: string;
  delay: number;
}

interface MarketPriceCardProps {
  icon: ReactNode;
  name: string;
  hindiName: string;
  location: string;
  time: string;
  price: string;
  status: "Up" | "Down" | "Stable";
  delay: number;
}

interface ForumPostCardProps {
  avatar: string;
  name: string;
  time: string;
  isExpert: boolean;
  post: string;
  replies: number;
  upvotes: number;
  delay: number;
}

interface ScreenProps {
  setScreen: React.Dispatch<React.SetStateAction<Screen>>;
}

interface HomeScreenProps extends ScreenProps {
  toggleTheme: () => void;
  isDarkMode: boolean;
}

// SECTION: Reusable Components

const QuickAccessButton: FC<QuickAccessButtonProps> = ({
  icon,
  title,
  subtitle,
  color,
  darkColor,
  delay,
  onClick,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 10, delay }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full p-4 rounded-xl flex items-center mb-4 shadow-lg cursor-pointer ${color} ${darkColor}`}
    >
      <div className="mr-4 bg-white/60 dark:bg-slate-700/50 p-3 rounded-full">
        {icon}
      </div>
      <div>
        <h3 className="font-bold text-gray-800 dark:text-gray-100 text-lg">
          {title}
        </h3>
        <p className="text-sm text-gray-700 dark:text-gray-300">{subtitle}</p>
      </div>
    </motion.div>
  );
};

const TreatmentStep: FC<TreatmentStepProps> = ({
  icon,
  title,
  content,
  isInitiallyOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(isInitiallyOpen);
  return (
    <div className="border-b border-gray-200 dark:border-slate-700">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-4 text-left"
      >
        <div className="flex items-center">
          <div className="mr-4 text-red-500 dark:text-red-400">{icon}</div>
          <span className="font-semibold text-gray-700 dark:text-gray-200">
            {title}
          </span>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronLeft className="h-5 w-5 transform rotate-[-90deg] text-gray-500 dark:text-gray-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-4 pr-4 pl-12 text-gray-600 dark:text-gray-400">
              {content}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SchemeCard: FC<SchemeCardProps> = ({
  icon,
  title,
  description,
  eligibility,
  delay,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-5 flex flex-col h-full"
    >
      <div className="flex items-start flex-grow">
        <div className="mr-4 flex-shrink-0 text-blue-500 dark:text-blue-400">
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">
            {title}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mt-1">{description}</p>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
        <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
          Eligibility:
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {eligibility}
        </p>
      </div>
      <button className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors dark:bg-blue-600 dark:hover:bg-blue-700">
        Learn More
      </button>
    </motion.div>
  );
};

const MarketPriceCard: FC<MarketPriceCardProps> = ({
  icon,
  name,
  hindiName,
  location,
  time,
  price,
  status,
  delay,
}) => {
  const statusConfig = {
    Up: {
      text: "Up",
      color: "text-green-500 dark:text-green-400",
      icon: <ArrowUp size={16} />,
    },
    Down: {
      text: "Down",
      color: "text-red-500 dark:text-red-400",
      icon: <ArrowDown size={16} />,
    },
    Stable: {
      text: "Stable",
      color: "text-gray-500 dark:text-gray-400",
      icon: <TrendingUp size={16} className="rotate-45" />,
    },
  };
  const currentStatus = statusConfig[status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: "spring", stiffness: 100 }}
      className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-lg flex items-center"
    >
      <div className="p-3 bg-yellow-100 dark:bg-yellow-800/50 rounded-full mr-4">
        {icon}
      </div>
      <div className="flex-grow">
        <h3 className="font-bold text-lg text-gray-800 dark:text-gray-100">
          {name} <span className="text-gray-500">({hindiName})</span>
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">{location}</p>
        <p className="text-xs text-gray-400 dark:text-gray-500">{time}</p>
      </div>
      <div className="text-right">
        <p className="font-bold text-xl text-gray-800 dark:text-gray-100">
          ₹ {price}
        </p>
        <div
          className={`flex items-center justify-end text-sm font-semibold ${currentStatus.color}`}
        >
          {currentStatus.icon}
          <span className="ml-1">{currentStatus.text}</span>
        </div>
      </div>
    </motion.div>
  );
};

const ForumPostCard: FC<ForumPostCardProps> = ({
  name,
  time,
  isExpert,
  post,
  replies,
  upvotes,
  delay,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-lg"
    >
      <div className="flex items-center mb-3">
        {/* <img src={avatar} alt={name} className="w-10 h-10 rounded-full mr-3" /> */}
        <div>
          <div className="flex items-center">
            <p className="font-bold text-gray-800 dark:text-gray-100">{name}</p>
            {isExpert && (
              <span className="ml-2 text-xs bg-red-100 dark:bg-red-500/30 text-red-600 dark:text-red-300 px-2 py-0.5 rounded-full font-semibold">
                Expert
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">{time}</p>
        </div>
      </div>
      <p className="text-gray-700 dark:text-gray-300 mb-4">{post}</p>
      <div className="flex justify-between items-center text-gray-500 dark:text-gray-400">
        <div className="flex items-center space-x-4">
          <span className="flex items-center text-sm">
            <MessageCircle size={16} className="mr-1.5" /> {replies} Replies
          </span>
          <span className="flex items-center text-sm">
            <ThumbsUp size={16} className="mr-1.5" /> {upvotes} Upvotes
          </span>
        </div>
        <button className="bg-yellow-100 dark:bg-yellow-800/50 text-yellow-800 dark:text-yellow-200 font-semibold px-4 py-1.5 rounded-lg text-sm hover:bg-yellow-200 dark:hover:bg-yellow-800">
          View Details
        </button>
      </div>
    </motion.div>
  );
};

// SECTION: Screen Components

const HomeScreen: FC<HomeScreenProps> = ({
  setScreen,
  toggleTheme,
  isDarkMode,
}) => {
  return (
    <div className="bg-gray-50 dark:bg-slate-900 w-full max-w-4xl min-h-screen font-sans flex flex-col antialiased sm:border dark:sm:border-slate-700 sm:shadow-2xl sm:rounded-2xl overflow-hidden">
      <header className="flex justify-between items-center p-4">
        <div></div>
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="text-2xl font-bold text-center text-gray-800 dark:text-gray-100"
        >
          AI Krishi Mitra
        </motion.h1>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700"
        >
          {isDarkMode ? (
            <Sun className="text-yellow-400" />
          ) : (
            <Moon className="text-slate-800" />
          )}
        </button>
      </header>

      <main className="flex-grow overflow-y-auto px-5 pt-0 pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 120, delay: 0.2 }}
          className="bg-gradient-to-br from-yellow-200 to-yellow-100 dark:from-yellow-800 dark:to-yellow-900 p-6 rounded-2xl text-center mb-8 shadow-md"
        >
          <div className="inline-block bg-white/50 dark:bg-black/20 p-4 rounded-full">
            <Wheat className="h-12 w-12 text-yellow-800 dark:text-yellow-300" />
          </div>
          <h2 className="text-3xl font-bold mt-4 text-yellow-900 dark:text-yellow-200">
            Welcome!
          </h2>
          <p className="text-yellow-800 dark:text-yellow-300 mt-1">
            Your guide to thriving agriculture.
          </p>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 120, delay: 0.4 }}
          className="text-xl font-bold text-gray-700 dark:text-gray-200 mb-4"
        >
          Quick Access
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
          <QuickAccessButton
            icon={
              <MessageSquare
                size={24}
                className="text-green-800 dark:text-green-300"
              />
            }
            title="Ask a Question"
            subtitle="Voice or text support"
            color="bg-green-200 hover:bg-green-300"
            darkColor="dark:bg-green-800/50 dark:hover:bg-green-700/60"
            delay={0.6}
            onClick={() => setScreen("chat")}
          />
          <QuickAccessButton
            icon={
              <Camera size={24} className="text-red-800 dark:text-red-300" />
            }
            title="Upload Crop Photo"
            subtitle="Diagnose plant issues"
            color="bg-red-200 hover:bg-red-300"
            darkColor="dark:bg-red-800/50 dark:hover:bg-red-700/60"
            delay={0.7}
            onClick={() => setScreen("diagnosis")}
          />
          <QuickAccessButton
            icon={
              <DollarSign
                size={24}
                className="text-green-800 dark:text-green-300"
              />
            }
            title="Market Prices"
            subtitle="Real-time crop rates"
            color="bg-green-200 hover:bg-green-300"
            darkColor="dark:bg-green-800/50 dark:hover:bg-green-700/60"
            delay={0.8}
            onClick={() => setScreen("prices")}
          />
          <QuickAccessButton
            icon={
              <Users size={24} className="text-red-800 dark:text-red-300" />
            }
            title="Schemes & Subsidies"
            subtitle="Expert advice & info"
            color="bg-red-200 hover:bg-red-300"
            darkColor="dark:bg-red-800/50 dark:hover:bg-red-700/60"
            delay={0.9}
            onClick={() => setScreen("schemes")}
          />
        </div>

        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 120, delay: 1.0 }}
          className="text-xl font-bold text-gray-700 dark:text-gray-200 mb-4 mt-8"
        >
          Daily Advisory
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, delay: 1.1 }}
          className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-lg"
        >
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Today&apos;s weather: Sunny with light breeze. Optimal for sowing
            new seeds. Check our &quot;Krishi Advisory&quot; section for
            detailed irrigation tips!
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-4 text-right">
            Last updated: October 20, 2023, 09:00 AM
          </p>
        </motion.div>
      </main>

      <nav className="sticky bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-t border-gray-200 dark:border-slate-700 flex justify-around items-center h-16 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] sm:hidden">
        <button
          onClick={() => setScreen("home")}
          className="flex flex-col items-center justify-center text-green-600 dark:text-green-400 w-1/5"
        >
          <Home size={24} />
          <span className="text-xs mt-1">Home</span>
        </button>
        <button
          onClick={() => setScreen("chat")}
          className="flex flex-col items-center justify-center text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400 w-1/5"
        >
          <MessageSquare size={24} />
          <span className="text-xs mt-1">Chat</span>
        </button>
        <button
          onClick={() => setScreen("prices")}
          className="flex flex-col items-center justify-center text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400 w-1/5"
        >
          <DollarSign size={24} />
          <span className="text-xs mt-1">Market</span>
        </button>
        <button
          onClick={() => setScreen("forum")}
          className="flex flex-col items-center justify-center text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400 w-1/5"
        >
          <Users size={24} />
          <span className="text-xs mt-1">Forum</span>
        </button>
      </nav>
    </div>
  );
};

const DiagnosisResultScreen: FC<ScreenProps> = ({ setScreen }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [isDiagnosing, setIsDiagnosing] = useState<boolean>(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setShowResult(false); // Hide old results when a new file is chosen
    }
  };

  const handleDiagnose = async () => {
    if (!selectedFile) return;
    setIsDiagnosing(true);
    const formData = new FormData();
    formData.append("cropImage", selectedFile);
    console.log("FormData created and ready to be sent:", {
      file: formData.get("cropImage"),
    });

    // Simulate network delay
    setTimeout(() => {
      setIsDiagnosing(false);
      setShowResult(true);
    }, 2000); // 2-second delay
  };

  return (
    <div className="bg-gray-50 dark:bg-slate-900 w-full max-w-4xl min-h-screen font-sans sm:border dark:sm:border-slate-700 sm:shadow-2xl sm:rounded-2xl overflow-hidden">
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10 p-4 flex items-center shadow-sm dark:shadow-slate-800">
        <button
          onClick={() => setScreen("home")}
          className="p-2 mr-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700"
        >
          <ChevronLeft className="h-6 w-6 text-gray-600 dark:text-gray-300" />
        </button>
        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">
          Crop Diagnosis
        </h1>
      </header>

      <main className="p-5 space-y-6 pb-8">
        {/* File Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-lg text-center"
        >
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
            Upload Your Crop Image
          </h2>
          <label
            htmlFor="file-upload"
            className="w-full h-48 sm:h-64 border-2 border-dashed border-gray-300 dark:border-slate-600 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-700"
          >
            {previewUrl ? (
              <Image
                src={previewUrl}
                alt="Crop preview"
                width={200}
                height={200}
                className="w-full h-full object-cover rounded-xl"
              />
            ) : (
              <>
                <UploadCloud className="h-8 w-8 text-gray-400" />
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Tap to select an image
                </p>
              </>
            )}
          </label>
          <input
            id="file-upload"
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
          />

          {selectedFile && (
            <button
              onClick={handleDiagnose}
              disabled={isDiagnosing}
              className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center disabled:bg-gray-400"
            >
              {isDiagnosing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Diagnosing...
                </>
              ) : (
                "Diagnose Plant"
              )}
            </button>
          )}
        </motion.div>

        {/* Dummy Result Section - Conditionally Rendered */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-lg"
              >
                <h3 className="font-semibold text-gray-500 dark:text-gray-400 mb-3">
                  Detected Issue
                </h3>
                <div className="flex items-center mb-3">
                  <AlertCircle className="h-7 w-7 text-red-500 dark:text-red-400 mr-3" />
                  <h2 className="text-2xl font-bold text-red-600 dark:text-red-400">
                    Banana Leaf Spot
                  </h2>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Confidence Level
                </p>
                <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2.5">
                  <div
                    className="bg-green-500 dark:bg-green-400 h-2.5 rounded-full"
                    style={{ width: "80%" }}
                  ></div>
                </div>
                <div className="text-right text-sm font-bold text-gray-600 dark:text-gray-300 mt-1">
                  80%
                </div>
                <div className="mt-3 inline-block bg-red-100 dark:bg-red-500/20 text-red-800 dark:text-red-300 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">
                  High Severity
                </div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3 className="text-lg font-bold text-gray-700 dark:text-gray-200 mb-2">
                    Organic Solutions
                  </h3>
                  <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-lg space-y-4 text-gray-700 dark:text-gray-300 h-full">
                    <div className="flex items-start">
                      <SprayCan className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mr-4 mt-1 flex-shrink-0" />
                      <p>
                        <span className="font-bold">Neem Oil Spray:</span> Spray
                        a neem oil solution every 7-10 days.
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Droplets className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mr-4 mt-1 flex-shrink-0" />
                      <p>
                        <span className="font-bold">
                          Compost Tea Application:
                        </span>{" "}
                        Apply to the soil to boost immunity.
                      </p>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <h3 className="text-lg font-bold text-gray-700 dark:text-gray-200 mb-2">
                    Chemical Solutions
                  </h3>
                  <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-lg space-y-4 text-gray-700 dark:text-gray-300 h-full">
                    <div className="flex items-start">
                      <TestTube2 className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mr-4 mt-1 flex-shrink-0" />
                      <p>
                        <span className="font-bold">Fungicide (Mancozeb):</span>{" "}
                        Apply as per product instructions.
                      </p>
                    </div>
                    <div className="flex items-start">
                      <Leaf className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mr-4 mt-1 flex-shrink-0" />
                      <p>
                        <span className="font-bold">Copper-based Spray:</span>{" "}
                        Use to protect new foliage from infection.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="text-lg font-bold text-gray-700 dark:text-gray-200 mb-2">
                  Treatment Guide
                </h3>
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden px-4">
                  <TreatmentStep
                    icon={<Scissors size={20} />}
                    title="Step 1: Remove Affected Leaves"
                    content="Carefully prune and destroy all leaves showing signs of infection to prevent the disease from spreading."
                    isInitiallyOpen={true}
                  />
                  <TreatmentStep
                    icon={<Wind size={20} />}
                    title="Step 2: Improve Air Circulation"
                    content="Ensure there is adequate spacing between plants to reduce humidity and allow leaves to dry faster."
                  />
                  <TreatmentStep
                    icon={<SprayCan size={20} />}
                    title="Step 3: Apply Chosen Treatment"
                    content="Whether using an organic or chemical solution, apply it thoroughly, covering all surfaces of the plant."
                  />
                  <TreatmentStep
                    icon={<Repeat size={20} />}
                    title="Step 4: Monitor & Re-apply"
                    content="Keep a close eye on the plant's health and re-apply treatments according to the product's recommendations or after heavy rain."
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

const SchemesScreen: FC<ScreenProps> = ({ setScreen }) => {
  return (
    <div className="bg-gray-50 dark:bg-slate-900 w-full max-w-5xl min-h-screen font-sans sm:border dark:sm:border-slate-700 sm:shadow-2xl sm:rounded-2xl overflow-hidden">
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10 p-4 flex items-center shadow-sm dark:shadow-slate-800">
        <button
          onClick={() => setScreen("home")}
          className="p-2 mr-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700"
        >
          <ChevronLeft className="h-6 w-6 text-gray-600 dark:text-gray-300" />
        </button>
        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">
          Schemes & Subsidies
        </h1>
      </header>
      <main className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
        <SchemeCard
          icon={<Building size={24} />}
          title="Pradhan Mantri Kisan Samman Nidhi"
          description="Financial support to all landholding farmer families in the country."
          eligibility="All small and marginal farmer families."
          delay={0.1}
        />
        <SchemeCard
          icon={<TrendingUp size={24} />}
          title="Kisan Credit Card (KCC)"
          description="Provides farmers with timely access to credit for their cultivation and other needs."
          eligibility="Farmers, agricultural groups."
          delay={0.2}
        />
        <SchemeCard
          icon={<CheckCircle size={24} />}
          title="Pradhan Mantri Fasal Bima Yojana (PMFBY)"
          description="An insurance service for farmers for their yields."
          eligibility="All farmers including sharecroppers and tenant farmers growing notified crops."
          delay={0.3}
        />
      </main>
    </div>
  );
};

const MarketPricesScreen: FC<ScreenProps> = ({ setScreen }) => {
  const marketData: Omit<MarketPriceCardProps, "delay">[] = [
    {
      name: "Onion",
      hindiName: "प्याज",
      location: "Lasalgaon Mandi, Maharashtra",
      time: "Today, 10:15 AM",
      price: "1,200",
      status: "Down",
      icon: <SprayCan className="text-purple-700 dark:text-purple-200" />,
    },
    {
      name: "Potato",
      hindiName: "आलू",
      location: "Agra Mandi, Uttar Pradesh",
      time: "Today, 09:30 AM",
      price: "1,500",
      status: "Stable",
      icon: <Scissors className="text-orange-700 dark:text-orange-200" />,
    },
    {
      name: "Sugarcane",
      hindiName: "गन्ना",
      location: "Meerut Mandi, Uttar Pradesh",
      time: "Today, 12:00 PM",
      price: "310",
      status: "Up",
      icon: <Repeat className="text-green-700 dark:text-green-200" />,
    },
    {
      name: "Groundnut",
      hindiName: "मूंगफली",
      location: "Rajkot Mandi, Gujarat",
      time: "Today, 01:15 PM",
      price: "5,400",
      status: "Up",
      icon: <Leaf className="text-amber-700 dark:text-amber-200" />,
    },
    {
      name: "Soybean",
      hindiName: "सोयाबीन",
      location: "Indore Mandi, Madhya Pradesh",
      time: "Today, 10:50 AM",
      price: "4,250",
      status: "Down",
      icon: <TestTube2 className="text-yellow-600 dark:text-yellow-300" />,
    },
    {
      name: "Mustard",
      hindiName: "सरसों",
      location: "Jaipur Mandi, Rajasthan",
      time: "Today, 11:40 AM",
      price: "6,100",
      status: "Stable",
      icon: <Sun className="text-yellow-500 dark:text-yellow-200" />,
    },
    {
      name: "Banana",
      hindiName: "केला",
      location: "Burhanpur Mandi, Madhya Pradesh",
      time: "Today, 08:55 AM",
      price: "950",
      status: "Up",
      icon: <Leaf className="text-green-500 dark:text-green-200" />,
    },
    {
      name: "Chili",
      hindiName: "मिर्च",
      location: "Guntur Mandi, Andhra Pradesh",
      time: "Today, 12:20 PM",
      price: "9,500",
      status: "Down",
      icon: <AlertCircle className="text-red-600 dark:text-red-300" />,
    },
    {
      name: "Turmeric",
      hindiName: "हल्दी",
      location: "Erode Mandi, Tamil Nadu",
      time: "Today, 11:10 AM",
      price: "7,800",
      status: "Up",
      icon: <Wheat className="text-yellow-600 dark:text-yellow-200" />,
    },
    {
      name: "Maize",
      hindiName: "मक्का",
      location: "Nizamabad Mandi, Telangana",
      time: "Today, 09:20 AM",
      price: "2,050",
      status: "Stable",
      icon: <Wind className="text-blue-600 dark:text-blue-300" />,
    },
  ];

  return (
    <div className="bg-gray-50 dark:bg-slate-900 w-full max-w-4xl min-h-screen font-sans sm:border dark:sm:border-slate-700 sm:shadow-2xl sm:rounded-2xl overflow-hidden">
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10 p-4 flex items-center shadow-sm dark:shadow-slate-800">
        <button
          onClick={() => setScreen("home")}
          className="p-2 mr-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700"
        >
          <ChevronLeft className="h-6 w-6 text-gray-600 dark:text-gray-300" />
        </button>
        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">
          Market Prices
        </h1>
      </header>
      <main className="p-5 flex flex-col gap-y-4 pb-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Search crop name..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {marketData.map((item, index) => (
            <MarketPriceCard
              key={item.name}
              {...item}
              delay={0.1 + index * 0.1}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

// MODIFIED CHAT SCREEN WITH VAPI AGENT LOGIC
const ChatScreen: FC<ScreenProps> = ({ setScreen }) => {
  const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState<SavedMessage[]>([]);

  // VAPI event listeners setup
  useEffect(() => {
    const onCallStart = () => setCallStatus(CallStatus.ACTIVE);
    const onCallEnd = () => setCallStatus(CallStatus.FINISHED);

    const onMessage = (message: VapiMessage) => {
      if (message.type === "transcript" && message.transcriptType === "final") {
        const newMessage = {
          role: message.role,
          content: message.transcript || "",
        };
        setMessages((prev) => [...prev, newMessage]);
      }
    };

    const onSpeechStart = () => setIsSpeaking(true);
    const onSpeechEnd = () => setIsSpeaking(false);
    const onError = (error: Error) => console.log(error);

    vapi.on("call-start", onCallStart);
    vapi.on("call-end", onCallEnd);
    vapi.on("message", onMessage);
    vapi.on("speech-start", onSpeechStart);
    vapi.on("speech-end", onSpeechEnd);

    return () => {
      vapi.off("call-start", onCallStart);
      vapi.off("call-end", onCallEnd);
      vapi.off("message", onMessage);
      vapi.off("speech-start", onSpeechStart);
      vapi.off("speech-end", onSpeechEnd);
    };
  }, []);

  // Effect to handle the end of a call
  useEffect(() => {
    if (callStatus === CallStatus.FINISHED) {
      console.log("The call has finished.");
      // You could add logic here to navigate away or show a summary
    }
  }, [messages, callStatus]);

  const handleCall = async () => {
    setCallStatus(CallStatus.CONNECTING);
    try {
      // Make sure your VAPI token is set in the environment variables
      await vapi.start(process.env.NEXT_PUBLIC_WORKFLOW_TOKEN!, {});
    } catch (error) {
      console.error("VAPI call start failed:", error);
      setCallStatus(CallStatus.INACTIVE);
    }
  };

  const handleEndCall = async () => {
    setCallStatus(CallStatus.FINISHED);
    vapi.stop();
  };

  const lastMessage = messages[messages.length - 1]?.content;
  const isCallInactiveOrFinished =
    callStatus === CallStatus.INACTIVE || callStatus === CallStatus.FINISHED;

  return (
    <div className="bg-gray-50 dark:bg-slate-900 w-full max-w-sm md:max-w-md min-h-screen font-sans sm:border dark:sm:border-slate-700 sm:shadow-2xl sm:rounded-2xl flex flex-col overflow-hidden">
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10 p-4 flex items-center shadow-sm dark:shadow-slate-800">
        <button
          onClick={() => setScreen("home")}
          className="p-2 mr-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700"
        >
          <ChevronLeft className="h-6 w-6 text-gray-600 dark:text-gray-300" />
        </button>
        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">
          Voice Support
        </h1>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center p-5 space-y-6">
        {/* AI Assistant Panel */}
        <div className="w-full bg-purple-700 text-white flex flex-col items-center justify-center p-6 rounded-2xl">
          <div className="text-center relative">
            <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg mb-4 relative flex items-center justify-center bg-purple-500">
              {isSpeaking && (
                <span className="absolute top-0 left-0 w-full h-full animate-ping bg-gray-400 rounded-full opacity-30" />
              )}
              <Mic size={48} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2">AI Krishi Mitra</h2>
            <p className="text-sm opacity-80">
              {callStatus === CallStatus.ACTIVE
                ? "Listening..."
                : "Ready to help"}
            </p>
          </div>
        </div>

        {/* Transcript Display */}
        <div className="w-full h-24">
          {messages.length > 0 && lastMessage && (
            <div className="p-4 bg-white dark:bg-slate-800 rounded-lg w-full shadow h-full flex items-center justify-center">
              <p className="text-gray-800 dark:text-gray-200 text-base text-center">
                {lastMessage}
              </p>
            </div>
          )}
        </div>

        {/* Call Control Button */}
        <div className="flex justify-center pt-4">
          {callStatus !== "ACTIVE" ? (
            <button
              type="button"
              className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-full font-semibold shadow-md transition duration-300 ease-in-out transform hover:scale-105 active:scale-95"
              onClick={handleCall}
            >
              <span
                className={cn(
                  "absolute animate-ping h-full w-full rounded-full opacity-75 bg-green-400",
                  callStatus !== "CONNECTING" && "hidden"
                )}
              />
              <span className="relative">
                {isCallInactiveOrFinished ? "Start Call" : "Connecting..."}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleEndCall}
              className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-full font-semibold shadow-md transition duration-300 ease-in-out transform hover:scale-105 active:scale-95"
            >
              End Call
            </button>
          )}
        </div>
      </main>
    </div>
  );
};

const ForumScreen: FC<ScreenProps> = ({ setScreen }) => {
  const forumData: Omit<ForumPostCardProps, "delay">[] = [
    {
      name: "Priya Sharma",
      time: "2 hours ago",
      isExpert: false,
      avatar: "https://placehold.co/40x40/FFC0CB/333333?text=PS",
      post: "मेरे टमाटर के पौधों पर पत्तियां पीली पड़ रही हैं। क्या कारण हो सकता है और मुझे क्या करना चाहिए? (My tomato plant leaves are turning yellow. What could be the reason and what should I do?)",
      replies: 7,
      upvotes: 23,
    },
    {
      name: "Dr. Rahul Verma",
      time: "5 hours ago",
      isExpert: true,
      avatar: "https://placehold.co/40x40/ADD8E6/333333?text=RV",
      post: "धान की फसल में पानी का सही स्तर कैसे बनाए रखें ताकि उपज अधिकतम हो? (How to maintain the correct water level in paddy fields for maximum yield?)",
      replies: 12,
      upvotes: 45,
    },
    {
      name: "Ramesh Yadav",
      time: "3 hours ago",
      isExpert: false,
      avatar: "https://placehold.co/40x40/FFB6C1/333333?text=RY",
      post: "मक्का की खेती के लिए सबसे उपयुक्त मौसम कौन सा है? (Which is the best season for maize cultivation?)",
      replies: 6,
      upvotes: 15,
    },
    {
      name: "Dr. Kavita Singh",
      time: "30 minutes ago",
      isExpert: true,
      avatar: "https://placehold.co/40x40/87CEEB/333333?text=KS",
      post: "जलवायु परिवर्तन का गेहूँ की पैदावार पर क्या प्रभाव पड़ता है? (How does climate change affect wheat yield?)",
      replies: 10,
      upvotes: 38,
    },
    {
      name: "Dr. Rahul Verma",
      time: "5 hours ago",
      isExpert: true,
      avatar: "https://placehold.co/40x40/ADD8E6/333333?text=RV",
      post: "धान की फसल में पानी का सही स्तर कैसे बनाए रखें ताकि उपज अधिकतम हो? (How to maintain the correct water level in paddy fields for maximum yield?)",
      replies: 12,
      upvotes: 45,
    },
    {
      name: "Anita Sharma",
      time: "2 hours ago",
      isExpert: false,
      avatar: "https://placehold.co/40x40/90EE90/333333?text=AS",
      post: "क्या जैविक खाद का उपयोग करने से टमाटर की फसल की गुणवत्ता बेहतर होती है? (Does using organic manure improve the quality of tomato crops?)",
      replies: 8,
      upvotes: 27,
    },
    {
      name: "Dr. Suresh Patel",
      time: "1 day ago",
      isExpert: true,
      avatar: "https://placehold.co/40x40/FFD580/333333?text=SP",
      post: "कपास की फसल में कीट प्रबंधन के लिए सबसे प्रभावी तरीका कौन सा है? (What is the most effective method for pest management in cotton crops?)",
      replies: 19,
      upvotes: 62,
    },
    {
      name: "Ramesh Yadav",
      time: "3 hours ago",
      isExpert: false,
      avatar: "https://placehold.co/40x40/FFB6C1/333333?text=RY",
      post: "मक्का की खेती के लिए सबसे उपयुक्त मौसम कौन सा है? (Which is the best season for maize cultivation?)",
      replies: 6,
      upvotes: 15,
    },
  ];
  return (
    <div className="bg-gray-50 dark:bg-slate-900 w-full max-w-5xl min-h-screen font-sans sm:border dark:sm:border-slate-700 sm:shadow-2xl sm:rounded-2xl overflow-hidden">
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10 p-4 flex items-center shadow-sm dark:shadow-slate-800">
        <button
          onClick={() => setScreen("home")}
          className="p-2 mr-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700"
        >
          <ChevronLeft className="h-6 w-6 text-gray-600 dark:text-gray-300" />
        </button>
        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">
          Community Forum
        </h1>
      </header>
      <main className="p-5 flex flex-col gap-y-4 pb-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Search forum posts..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {forumData.map((post, index) => (
            <ForumPostCard key={index} {...post} delay={0.1 + index * 0.1} />
          ))}
        </div>
      </main>
    </div>
  );
};

// SECTION: Main App Component for Navigation

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const MainContent = () => {
    const screens: Record<Screen, ReactNode> = {
      home: (
        <HomeScreen
          setScreen={setScreen}
          toggleTheme={toggleTheme}
          isDarkMode={isDarkMode}
        />
      ),
      diagnosis: <DiagnosisResultScreen setScreen={setScreen} />,
      schemes: <SchemesScreen setScreen={setScreen} />,
      prices: <MarketPricesScreen setScreen={setScreen} />,
      chat: <ChatScreen setScreen={setScreen} />,
      forum: <ForumScreen setScreen={setScreen} />,
    };

    type AnimationConfig = {
      initial?: TargetAndTransition;
      animate?: TargetAndTransition;
      exit?: TargetAndTransition;
    };

    const animationConfig: Record<string, AnimationConfig> = {
      home: { exit: { opacity: 0, scale: 0.9 } },
      diagnosis: {
        initial: { opacity: 0, scale: 1.1 },
        animate: { opacity: 1, scale: 1 },
      },
      schemes: {
        initial: { opacity: 0, x: 300 },
        animate: { opacity: 1, x: 0 },
      },
      prices: {
        initial: { opacity: 0, y: 300 },
        animate: { opacity: 1, y: 0 },
      },
      chat: {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
      },
      forum: {
        initial: { opacity: 0, y: -300 },
        animate: { opacity: 1, y: 0 },
      },
    };

    return (
      <motion.div
        key={screen}
        initial={animationConfig[screen]?.initial || {}}
        animate={animationConfig[screen]?.animate || {}}
        exit={animationConfig[screen]?.exit || {}}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="w-full flex justify-center"
      >
        {screens[screen]}
      </motion.div>
    );
  };

  return (
    <div className="flex justify-center bg-gray-200 dark:bg-slate-800 p-0 sm:p-4 md:p-8 min-h-screen">
      <AnimatePresence mode="wait">
        <MainContent />
      </AnimatePresence>
    </div>
  );
}
