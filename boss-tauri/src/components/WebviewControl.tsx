import React from "react";
import { Globe, ExternalLink, RefreshCw, Cpu, CheckCircle } from "lucide-react";

interface WebviewControlProps {
  webviewUrl: string;
  onOpenTargetWindow: () => void;
  onSyncSelectors: () => void;
}

export const WebviewControl: React.FC<WebviewControlProps> = ({ webviewUrl, onOpenTargetWindow, onSyncSelectors }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2 text-sm font-bold text-white border-b border-slate-800 pb-3">
          <Globe className="w-4 h-4 text-cyan-400" />
          BOSS 直聘网页内嵌控制
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <div>
              <div className="text-xs font-semibold text-slate-200">目标通信域名</div>
              <div className="text-xs text-cyan-400 font-mono mt-0.5">{webviewUrl}</div>
            </div>
          </div>

          <button
            onClick={onOpenTargetWindow}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs shadow-lg shadow-blue-600/20 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" /> 唤起 BOSS 直聘原生独立 Webview 窗口
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/60 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
              <span className="flex items-center gap-1.5"><Cpu className="w-4 h-4 text-cyan-400" /> 选择器与 Prompt 热更新</span>
              <span className="text-emerald-400 text-[11px] flex items-center gap-1"><CheckCircle className="w-3 h-3" /> 已同步</span>
            </div>
            <p className="text-[11px] text-slate-400">已与 Cloudflare Worker / Remote Config 云端服务器连接，免升级即时支持最新 CSS 规则。</p>
            <button
              onClick={onSyncSelectors}
              className="w-full mt-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" /> 强制同步云端 Selector
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/60 space-y-2">
            <div className="text-xs font-semibold text-slate-200">Tauri 原生客户端优势</div>
            <ul className="text-[11px] text-slate-400 space-y-1 list-disc list-inside">
              <li>无需开启浏览器“开发者模式”</li>
              <li>无需导入离线扩展 zip 文件夹</li>
              <li>不会触发 Chrome 离线扩展警告拦截</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
