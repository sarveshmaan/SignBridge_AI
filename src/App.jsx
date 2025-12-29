import React, { useState } from "react";

export default function SignBridgeApp() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("history");
  const [textInput, setTextInput] = useState("");

  const recentTranslations = [
    {
      time: "10:42 AM",
      text: '"Nice to meet you, I will join from february."',
    },
    { time: "10:41 AM", text: '"My name is Punit."' },
    { time: "10:38 AM", text: '"Can you help me find the train station?"' },
  ];

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="bg-[#f6f6f8] dark:bg-[#161121] text-[#131118] dark:text-white font-sans min-h-screen flex flex-col overflow-hidden">
        {/* Top Navigation Bar */}
        <header className="h-16 flex items-center justify-between border-b border-[#dedbe6] dark:border-[#2d2a3b] px-6 bg-white dark:bg-[#1e1a2e] z-20 shadow-sm relative">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 text-[#6324eb] bg-[#6324eb]/10 rounded-lg flex items-center justify-center">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                />
              </svg>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-[#131118] dark:text-white">
              SignBridge
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-[#f6f6f8] dark:bg-[#2d2a3b] p-1 rounded-lg border border-[#dedbe6] dark:border-transparent">
              <button
                onClick={() => setActiveTab("history")}
                className={`px-3 py-1.5 text-sm font-medium rounded flex items-center gap-2 ${
                  activeTab === "history"
                    ? "text-[#6324eb] bg-white dark:bg-[#3e3a4f] shadow-sm"
                    : "text-gray-500 dark:text-gray-400 hover:text-[#131118] dark:hover:text-white"
                }`}
              >
                <span className="text-[18px]">🕐</span>
                <span className="hidden sm:inline">History</span>
              </button>
              <button
                onClick={() => setActiveTab("live")}
                className={`px-3 py-1.5 text-sm font-medium rounded flex items-center gap-2 ${
                  activeTab === "live"
                    ? "text-[#6324eb] bg-white dark:bg-[#3e3a4f] shadow-sm"
                    : "text-gray-500 dark:text-gray-400 hover:text-[#131118] dark:hover:text-white"
                }`}
              >
                <span className="text-[18px]">📹</span>
                <span className="hidden sm:inline">Live</span>
              </button>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-gray-100 dark:hover:bg-[#2d2a3b] text-gray-600 dark:text-gray-300 transition-colors"
            >
              {darkMode ? "🌙" : "☀️"}
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#6324eb] to-blue-400 p-[2px]">
              <div className="w-full h-full rounded-full bg-white dark:bg-[#1e1a2e] flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-[#6324eb] flex items-center justify-center text-white font-bold">
                  U
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 flex overflow-hidden">
          {/* Sidebar (History Log) */}
          <aside className="w-80 bg-white dark:bg-[#1e1a2e] border-r border-[#dedbe6] dark:border-[#2d2a3b] flex-col hidden lg:flex z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
            <div className="p-4 border-b border-[#dedbe6] dark:border-[#2d2a3b] flex justify-between items-center bg-gray-50/50 dark:bg-[#1a1625]">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Recent Translations
              </h3>
              <span className="text-xs bg-[#6324eb]/10 text-[#6324eb] px-2 py-0.5 rounded-full font-medium">
                Today
              </span>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {recentTranslations.map((item, index) => (
                <div
                  key={index}
                  className="p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-[#2d2a3b] cursor-pointer group transition-colors border border-transparent hover:border-gray-200 dark:hover:border-[#3e3a4f]"
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-medium text-gray-400">
                      {item.time}
                    </span>
                    <span className="text-gray-400 opacity-0 group-hover:opacity-100">
                      🔖
                    </span>
                  </div>
                  <p className="text-sm text-[#131118] dark:text-gray-200 font-medium leading-snug">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </aside>

          {/* Main Workspace */}
          <div className="flex-1 flex flex-col min-w-0 bg-[#f8f9fc] dark:bg-[#0f0b16]">
            {/* Split View Container */}
            <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto">
              {/* Left Panel: Webcam Feed */}
              <div className="relative flex flex-col h-full min-h-[400px]">
                <div className="absolute -top-3 left-4 bg-[#6324eb] text-white text-xs font-bold px-2 py-0.5 rounded shadow-sm z-20 flex items-center gap-1">
                  <span className="animate-pulse w-1.5 h-1.5 rounded-full bg-red-400"></span>
                  LIVE INPUT
                </div>
                <div className="flex-1 bg-black rounded-xl overflow-hidden shadow-lg border-2 border-[#6324eb]/20 dark:border-[#6324eb]/40 relative group">
                  {/* Webcam Placeholder */}
                  <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <svg
                        className="w-16 h-16 mx-auto mb-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                      <p className="text-sm">Camera Feed</p>
                    </div>
                  </div>

                  {/* Tracking Overlay UI */}
                  <svg
                    className="absolute inset-0 w-full h-full opacity-60 pointer-events-none"
                    preserveAspectRatio="none"
                    viewBox="0 0 100 100"
                  >
                    <rect
                      fill="none"
                      height="40"
                      rx="2"
                      stroke="#6324eb"
                      strokeDasharray="2,2"
                      strokeWidth="0.5"
                      width="40"
                      x="30"
                      y="30"
                    />
                    <circle cx="45" cy="45" fill="#6324eb" r="0.8" />
                    <circle cx="55" cy="45" fill="#6324eb" r="0.8" />
                    <circle cx="50" cy="40" fill="#6324eb" r="0.8" />
                    <path
                      d="M45 45 L50 40 L55 45"
                      fill="none"
                      stroke="#6324eb"
                      strokeWidth="0.3"
                    />
                  </svg>

                  {/* Controls Overlay */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-black/60 backdrop-blur-sm text-white p-2 rounded-full hover:bg-[#6324eb] transition-colors">
                      🎤
                    </button>
                    <button className="bg-red-500 text-white p-3 rounded-full shadow-lg hover:bg-red-600 transition-colors">
                      📹
                    </button>
                    <button className="bg-black/60 backdrop-blur-sm text-white p-2 rounded-full hover:bg-[#6324eb] transition-colors">
                      🔄
                    </button>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <span className="text-green-500 text-lg">✓</span>
                    <span>Hand tracking active</span>
                  </div>
                  <div className="text-xs text-gray-400 bg-white dark:bg-[#1e1a2e] px-2 py-1 rounded border border-[#dedbe6] dark:border-[#2d2a3b]">
                    FPS: 30
                  </div>
                </div>
              </div>

              {/* Right Panel: Translation Output */}
              <div className="flex flex-col h-full bg-white dark:bg-[#1e1a2e] rounded-xl shadow-sm border border-[#dedbe6] dark:border-[#2d2a3b] overflow-hidden min-h-[400px]">
                <div className="p-4 border-b border-[#dedbe6] dark:border-[#2d2a3b] flex justify-between items-center bg-gray-50/50 dark:bg-[#1a1625]">
                  <h3 className="font-bold text-gray-700 dark:text-gray-200">
                    Translation Output
                  </h3>
                  <div className="flex gap-1">
                    <button className="text-gray-400 hover:text-[#6324eb] p-1 rounded hover:bg-gray-100 dark:hover:bg-[#2d2a3b]">
                      📋
                    </button>
                    <button className="text-gray-400 hover:text-[#6324eb] p-1 rounded hover:bg-gray-100 dark:hover:bg-[#2d2a3b]">
                      🔗
                    </button>
                  </div>
                </div>
                <div className="flex-1 p-8 flex flex-col justify-center items-center text-center relative">
                  <div className="max-w-md">
                    <h1 className="text-3xl md:text-4xl font-bold text-[#131118] dark:text-white leading-tight mb-2 tracking-tight">
                      "Hello, how are you today?"
                    </h1>
                    <p className="text-gray-400 dark:text-gray-500 text-sm mt-4 font-medium">
                      Confidence: 98%
                    </p>
                  </div>
                  <div className="absolute bottom-6 right-6">
                    <button className="flex items-center gap-2 bg-[#6324eb] hover:bg-[#4b1bb3] text-white px-5 py-3 rounded-full shadow-lg transition-all transform hover:scale-105 active:scale-95">
                      <span>🔊</span>
                      <span className="font-semibold text-sm">Speak Aloud</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section: Text-to-Sign */}
            <div className="h-auto bg-white dark:bg-[#1e1a2e] border-t border-[#dedbe6] dark:border-[#2d2a3b] p-4 lg:p-6 shadow-[0_-4px_24px_rgba(0,0,0,0.02)] z-10">
              <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-4 items-stretch md:items-center">
                <div className="flex-1 relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    ⌨️
                  </div>
                  <input
                    className="w-full bg-[#f6f6f8] dark:bg-[#0f0b16] text-[#131118] dark:text-white border border-[#dedbe6] dark:border-[#2d2a3b] rounded-lg pl-12 pr-12 py-4 focus:ring-2 focus:ring-[#6324eb] focus:border-transparent transition-all outline-none font-medium text-lg placeholder:text-gray-400"
                    placeholder="Type here to translate to sign language..."
                    type="text"
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#6324eb] hover:bg-[#4b1bb3] text-white p-2 rounded-md transition-colors shadow-sm">
                    ➤
                  </button>
                </div>
                <div className="hidden md:flex items-center gap-3 pl-4 border-l border-[#dedbe6] dark:border-[#2d2a3b]">
                  <div className="text-right">
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Sign Preview
                    </p>
                    <p className="text-sm font-bold text-[#131118] dark:text-white">
                      "Hello"
                    </p>
                  </div>
                  <div className="w-24 h-16 bg-gray-100 dark:bg-[#1a1625] rounded-lg overflow-hidden border border-[#dedbe6] dark:border-[#2d2a3b] relative group cursor-pointer shadow-sm">
                    <div className="absolute inset-0 bg-gray-300 dark:bg-gray-700 flex items-center justify-center">
                      <span className="text-2xl">👋</span>
                    </div>
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white text-2xl">▶</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
