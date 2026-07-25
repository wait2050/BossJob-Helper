import React, { useState } from "react";
import { Play, Square, SlidersHorizontal, Clock } from "lucide-react";

interface DashboardProps {
  isRunning: boolean;
  onToggleRun: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ isRunning, onToggleRun }) => {
  const [filters, setFilters] = useState({
    jobType: "全部",
    experience: "不限",
    education: "不限",
    companyScale: "不限",
    bossPriority: true,
  });

  const [schedules, setSchedules] = useState({
    workdayOnly: true,
    skipLunch: true,
    adaptiveInterval: true,
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* 顶部状态与快速控制条 */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`w-4 h-4 rounded-full ${isRunning ? "bg-emerald-500 animate-pulse" : "bg-slate-600"}`} />
          <div>
            <h2 className="text-base font-bold text-white">
              {isRunning ? "海投引擎运行中..." : "海投引擎处于就绪状态"}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isRunning ? "已连接嵌入式 BOSS 直聘网页，正在自动检索并进行 AI 招呼语沟通" : "请配置好下方的筛选参数后，点击【一键启动海投】"}
            </p>
          </div>
        </div>

        <button
          onClick={onToggleRun}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-lg ${
            isRunning
              ? "bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/30"
              : "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-blue-500/30"
          }`}
        >
          {isRunning ? (
            <>
              <Square className="w-4 h-4 fill-white" /> 暂停海投
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-white" /> 启动海投引擎
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 左侧：4 维精准筛选条件 */}
        <div className="md:col-span-2 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2 text-sm font-bold text-white border-b border-slate-800 pb-3">
            <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
            4 维维度筛选配置 (URL 级精准过滤)
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 font-medium block mb-1.5">工作经验</label>
              <select
                value={filters.experience}
                onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option>不限</option>
                <option>在校/应届</option>
                <option>3年以内</option>
                <option>3-5年</option>
                <option>5-10年</option>
                <option>10年以上</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 font-medium block mb-1.5">学历要求</label>
              <select
                value={filters.education}
                onChange={(e) => setFilters({ ...filters, education: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option>不限</option>
                <option>大专</option>
                <option>本科</option>
                <option>硕士</option>
                <option>博士</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 font-medium block mb-1.5">公司规模</label>
              <select
                value={filters.companyScale}
                onChange={(e) => setFilters({ ...filters, companyScale: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option>不限</option>
                <option>0-20人</option>
                <option>20-99人</option>
                <option>100-499人</option>
                <option>500-999人</option>
                <option>1000-9999人</option>
                <option>10000人以上</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 font-medium block mb-1.5">求职类型</label>
              <select
                value={filters.jobType}
                onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option>全部</option>
                <option>全职</option>
                <option>兼职/实习</option>
              </select>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="bossPriority"
                checked={filters.bossPriority}
                onChange={(e) => setFilters({ ...filters, bossPriority: e.target.checked })}
                className="rounded border-slate-700 bg-slate-950 text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor="bossPriority" className="text-xs text-slate-300 font-medium cursor-pointer">
                👔 高管/老板/法人直招优先沟通
              </label>
            </div>
            <span className="text-[11px] text-slate-500">同一公司只保留最高的 HR 职级岗位</span>
          </div>
        </div>

        {/* 右侧：3 个智能调度开关 */}
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2 text-sm font-bold text-white border-b border-slate-800 pb-3">
            <Clock className="w-4 h-4 text-cyan-400" />
            智能防封调度机制
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/60">
              <div>
                <div className="text-xs font-semibold text-slate-200">仅工作日投递</div>
                <div className="text-[11px] text-slate-400">周末自动挂起防异常高频</div>
              </div>
              <input
                type="checkbox"
                checked={schedules.workdayOnly}
                onChange={(e) => setSchedules({ ...schedules, workdayOnly: e.target.checked })}
                className="rounded border-slate-700 bg-slate-950 text-cyan-500"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/60">
              <div>
                <div className="text-xs font-semibold text-slate-200">避开午休时段</div>
                <div className="text-[11px] text-slate-400">12:00~14:00 自动暂停休眠</div>
              </div>
              <input
                type="checkbox"
                checked={schedules.skipLunch}
                onChange={(e) => setSchedules({ ...schedules, skipLunch: e.target.checked })}
                className="rounded border-slate-700 bg-slate-950 text-cyan-500"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/60">
              <div>
                <div className="text-xs font-semibold text-slate-200">自适应拟人间隔</div>
                <div className="text-[11px] text-slate-400">每投递3个自动休眠30秒</div>
              </div>
              <input
                type="checkbox"
                checked={schedules.adaptiveInterval}
                onChange={(e) => setSchedules({ ...schedules, adaptiveInterval: e.target.checked })}
                className="rounded border-slate-700 bg-slate-950 text-cyan-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
