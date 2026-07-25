import { useState } from "react";
import { Header } from "./components/Header";
import { Dashboard } from "./components/Dashboard";
import { AccountSection } from "./components/AccountSection";
import { HistorySection, HistoryItem } from "./components/HistorySection";
import { WebviewControl } from "./components/WebviewControl";
import { WebviewWindow } from "@tauri-apps/api/webviewWindow";

export function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [balance, setBalance] = useState(100);
  const [isRunning, setIsRunning] = useState(false);

  const [historyList, setHistoryList] = useState<HistoryItem[]>([
    {
      id: "1",
      jobName: "高级 React 前端工程师",
      companyName: "字节跳动",
      hrName: "张经理 (HRD)",
      salary: "25-35K·16薪",
      timestamp: "2026-07-25 14:20",
      status: "success",
    },
    {
      id: "2",
      jobName: "AI 应用全栈工程师",
      companyName: "美团",
      hrName: "王总 (联合创始人)",
      salary: "30-50K",
      timestamp: "2026-07-25 14:22",
      status: "success",
    },
  ]);

  const handleToggleRun = () => {
    setIsRunning((prev) => !prev);
  };

  const handleRedeemCard = async (cardCode: string): Promise<boolean> => {
    // 模拟对 Cloudflare Worker 卡密充值接口的请求
    await new Promise((res) => setTimeout(res, 800));
    if (cardCode.toUpperCase().startsWith("BOSS")) {
      setBalance((b) => b + 100);
      return true;
    }
    return false;
  };

  const handleClearHistory = () => {
    setHistoryList([]);
  };

  const handleRemoveItem = (id: string) => {
    setHistoryList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleOpenTargetWindow = async () => {
    try {
      const webview = new WebviewWindow("boss-webview", {
        url: "https://www.zhipin.com/web/geek/job",
        title: "BOSS 直聘 - 海投助手嵌入窗口",
        width: 1200,
        height: 800,
      });
      webview.once("tauri://created", () => {
        console.log("BOSS 直聘独立原生 Webview 窗口成功建立");
      });
    } catch (err) {
      console.warn("未在 Tauri 环境下运行，已模拟打开新窗口", err);
      window.open("https://www.zhipin.com/web/geek/job", "_blank");
    }
  };

  const handleSyncSelectors = () => {
    alert("已成功从 Cloudflare Worker (boss-worker) 拉取并同步最新 选择器 & AI Prompt !");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-white">
      <Header balance={balance} activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="p-6">
        {activeTab === "dashboard" && (
          <Dashboard isRunning={isRunning} onToggleRun={handleToggleRun} />
        )}

        {activeTab === "account" && (
          <AccountSection balance={balance} onRedeemCard={handleRedeemCard} />
        )}

        {activeTab === "history" && (
          <HistorySection
            historyList={historyList}
            onClearHistory={handleClearHistory}
            onRemoveItem={handleRemoveItem}
          />
        )}

        {activeTab === "webview" && (
          <WebviewControl
            webviewUrl="https://www.zhipin.com"
            onOpenTargetWindow={handleOpenTargetWindow}
            onSyncSelectors={handleSyncSelectors}
          />
        )}
      </main>
    </div>
  );
}

export default App;
