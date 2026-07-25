import React from "react";
import { Sparkles, Monitor, ShieldCheck, Zap } from "lucide-react";

interface HeaderProps {
  balance: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ balance, activeTab, setActiveTab }) => {
  const tabs = [
    { id: "dashboard", label: "投递控制台", icon: Zap },
    { id: "account", label: "卡密与额度", icon: ShieldCheck },
    { id: "history", label: "投递历史", icon: Sparkles },
    { id: "webview", label: "网页窗口控制", icon: Monitor },
  ];

  return (
    <header className="bg-slate-900/80 backdrop-blur border-b border-slate-800 sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
            BOSS 海投助手 <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">桌面版 v1.2.0</span>
          </h1>
          <p className="text-xs text-slate-400">Tauri 原生桌面端 · 免插件直接运行</p>
        </div>
      </div>

      <nav className="flex items-center gap-1 bg-slate-950/50 p-1.5 rounded-xl border border-slate-800/80">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </nav>

      <div className="flex items-center gap-3">
        <div className="bg-slate-800/60 border border-slate-700/60 px-3 py-1.5 rounded-xl text-right">
          <div className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider">剩余额度</div>
          <div className="text-sm font-bold text-cyan-400">{balance} 次</div>
        </div>
      </div>
    </header>
  );
};
