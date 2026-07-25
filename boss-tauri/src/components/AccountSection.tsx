import React, { useState } from "react";
import { KeyRound, CreditCard, ShieldCheck, CheckCircle, RefreshCw } from "lucide-react";

interface AccountSectionProps {
  balance: number;
  onRedeemCard: (cardCode: string) => Promise<boolean>;
}

export const AccountSection: React.FC<AccountSectionProps> = ({ balance, onRedeemCard }) => {
  const [cardInput, setCardInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardInput.trim()) return;

    setLoading(true);
    setMsg(null);
    try {
      const ok = await onRedeemCard(cardInput.trim());
      if (ok) {
        setMsg({ type: "success", text: "卡密兑换成功，投递额度已即时充值！" });
        setCardInput("");
      } else {
        setMsg({ type: "error", text: "卡密无效、已被使用或服务器鉴权失败。" });
      }
    } catch {
      setMsg({ type: "error", text: "兑换异常，请检查网络后再试。" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 左侧：额度资产卡片 */}
        <div className="bg-gradient-to-br from-blue-900/40 via-slate-900 to-slate-900 border border-blue-500/20 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <CreditCard className="w-32 h-32 text-cyan-400" />
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4" /> 账号额度资产
          </div>

          <div className="space-y-1">
            <div className="text-3xl font-extrabold text-white tracking-tight">{balance} <span className="text-sm font-medium text-slate-400">次</span></div>
            <p className="text-xs text-slate-400">每次成功自动沟通投递消耗 1 次额度</p>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>支持 Cloudflare KV 云端实时同步</span>
            <span className="text-emerald-400 flex items-center gap-1 font-medium"><CheckCircle className="w-3.5 h-3.5" /> 状态正常</span>
          </div>
        </div>

        {/* 右侧：卡密兑换卡片 */}
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white border-b border-slate-800 pb-3">
            <KeyRound className="w-4 h-4 text-cyan-400" />
            卡密额度充值
          </div>

          <form onSubmit={handleRedeem} className="space-y-4">
            <div>
              <label className="text-xs text-slate-400 font-medium block mb-1.5">输入购买的充值卡密</label>
              <input
                type="text"
                value={cardInput}
                onChange={(e) => setCardInput(e.target.value)}
                placeholder="例如: BOSS-A1B2C3D4E5"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500 font-mono tracking-wider"
              />
            </div>

            {msg && (
              <div className={`p-3 rounded-xl text-xs font-medium ${msg.type === "success" ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" : "bg-rose-500/10 border border-rose-500/20 text-rose-400"}`}>
                {msg.text}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : "立即兑换额度"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
