import React, { useState } from "react";
import { History, Search, Trash2, CheckCircle2, AlertCircle } from "lucide-react";

export interface HistoryItem {
  id: string;
  jobName: string;
  companyName: string;
  hrName: string;
  salary: string;
  timestamp: string;
  status: "success" | "failed";
}

interface HistorySectionProps {
  historyList: HistoryItem[];
  onClearHistory: () => void;
  onRemoveItem: (id: string) => void;
}

export const HistorySection: React.FC<HistorySectionProps> = ({ historyList, onClearHistory, onRemoveItem }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = historyList.filter(
    (item) =>
      item.jobName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.hrName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <History className="w-4 h-4 text-cyan-400" />
            已投递历史记录与去重表 ({historyList.length})
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="搜索公司/岗位/HR..."
                className="bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 w-56"
              />
            </div>

            {historyList.length > 0 && (
              <button
                onClick={onClearHistory}
                className="text-xs text-rose-400 hover:text-rose-300 bg-rose-500/10 border border-rose-500/20 px-3 py-1.5 rounded-xl font-medium flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> 清空历史
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs">
            暂无已记录的投递数据
          </div>
        ) : (
          <div className="divide-y divide-slate-800/60">
            {filtered.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between hover:bg-slate-800/30 px-3 rounded-xl transition-all">
                <div className="flex items-center gap-3">
                  {item.status === "success" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                  <div>
                    <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
                      {item.jobName}
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-cyan-400">{item.salary}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {item.companyName} · HR: {item.hrName}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-[11px] text-slate-500 font-mono">{item.timestamp}</span>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-slate-500 hover:text-rose-400 p-1"
                    title="删除此记录"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
