"use client"

import { useState } from "react"
import { 
  Users, 
  BarChart3, 
  FileText, 
  FolderHeart, 
  TrendingUp, 
  Plus, 
  ArrowUpRight, 
  ShieldCheck, 
  Settings, 
  Bell, 
  Calendar,
  Layers
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

// 대시보드 KPI 목업 데이터
const kpiStats = [
  {
    title: "누적 방문자 수",
    value: "2,840 명",
    change: "+14.2% 이번 주",
    icon: BarChart3,
    glowClass: "glow-aqua",
    textColor: "text-secondary"
  },
  {
    title: "등록 아기사자 수",
    value: "42 명",
    change: "+3.8% 이번 기수",
    icon: Users,
    glowClass: "glow-orange",
    textColor: "text-primary"
  },
  {
    title: "세션 자료 개수",
    value: "18 개",
    change: "+2개 최근 업데이트",
    icon: FileText,
    glowClass: "hover:shadow-[0_0_40px_rgba(103,232,249,0.2)]",
    textColor: "text-cyan-400"
  },
  {
    title: "등록 프로젝트 수",
    value: "8 개",
    change: "100% 매칭 완료",
    icon: FolderHeart,
    glowClass: "hover:shadow-[0_0_40px_rgba(0,132,255,0.2)]",
    textColor: "text-blue-500"
  }
]

// 최근 활동 리스트 데이터 (spec-table 용)
const recentMembers = [
  { id: 1, name: "김태희", track: "프론트엔드", role: "13기 부원", status: "활성화", date: "2026-05-30" },
  { id: 2, name: "이민우", track: "백엔드", role: "13기 부원", status: "대기중", date: "2026-05-29" },
  { id: 3, name: "박지성", track: "기획/디자인", role: "13기 부원", status: "활성화", date: "2026-05-28" },
  { id: 4, name: "정서연", track: "프론트엔드", role: "13기 부원", status: "검토중", date: "2026-05-28" },
  { id: 5, name: "최민준", track: "백엔드", role: "13기 부원", status: "활성화", date: "2026-05-27" }
]

// 트랙별 분포 통계 데이터
const trackDistribution = [
  { name: "프론트엔드", count: 18, percentage: 43, color: "bg-primary" },
  { name: "백엔드", count: 15, percentage: 36, color: "bg-secondary" },
  { name: "기획/디자인", count: 9, percentage: 21, color: "bg-gradient-to-r from-track-design to-track-design-end" }
]

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("dashboard")

  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#08090d] relative overflow-hidden">
      
      {/* 앰비언트 글로우 */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/[0.03] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-secondary/[0.02] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10 animate-reveal">
        {/* 상단 통합 헤더 */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-white/5">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="outline" className="rounded-full font-mono text-[10px] px-2.5 py-0.5 border-emerald-500/20 text-emerald-400 bg-emerald-500/5 flex items-center gap-1">
                <ShieldCheck className="size-3" />
                <span>ADMINISTRATOR CONSOLE</span>
              </Badge>
              <span className="text-[10px] text-muted-foreground/60 font-mono">SECURE AREA v1.2</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              관리자 <span className="gradient-text">대시보드</span>
            </h1>
          </div>

          {/* 헤더 액션 */}
          <div className="flex items-center gap-2.5">
            <button className="btn-pill-sm btn-pill-secondary flex items-center gap-1.5 active:scale-[var(--scale-press)] py-2 text-xs">
              <Bell className="size-3.5 text-muted-foreground" />
              <span>알림 3</span>
            </button>
            <button className="btn-pill-sm btn-pill-secondary flex items-center gap-1.5 active:scale-[var(--scale-press)] py-2 text-xs">
              <Settings className="size-3.5 text-muted-foreground" />
              <span>설정</span>
            </button>
            <button className="btn-pill-sm btn-pill-primary flex items-center gap-1.5 active:scale-[var(--scale-press)] py-2 text-xs font-semibold">
              <Plus className="size-3.5" />
              <span>신규 등록</span>
            </button>
          </div>
        </header>

        {/* ══ 1. 프리미엄 메쉬 장식 배너 (NVIDIA 스타일) ══ */}
        <div className="mb-10 p-6 sm:p-8 rounded-3xl bg-premium-mesh relative overflow-hidden border border-white/20 shadow-xl min-h-[160px] flex flex-col justify-between group">
          <div className="absolute inset-0 bg-noise-overlay pointer-events-none opacity-[0.06]" />
          <div className="relative z-10">
            <span className="eyebrow block mb-1 text-slate-800 font-mono text-[10px] font-bold tracking-widest">SYSTEM HEURISTIC REPORT</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              이번 학기 아기사자들의 학습 활동이 원활하게 운영 중입니다.
            </h2>
            <p className="text-slate-700 text-xs sm:text-sm max-w-xl leading-relaxed">
              디자인 시스템 기반의 전용 대시보드를 통해 누적 가입 현황 및 트랙별 분포, 세션 관리 상태를 원격으로 일원화 제어합니다.
            </p>
          </div>
        </div>

        {/* ══ 2. KPI 요약 카드 그리드 (4열) ══ */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {kpiStats.map((kpi, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl elevation-2 bg-card/50 border border-white/5 backdrop-blur-md card-interactive transition-all duration-300 relative overflow-hidden ${kpi.glowClass}`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-muted-foreground tracking-tight">{kpi.title}</span>
                <div className={`w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center ${kpi.textColor}`}>
                  <kpi.icon className="size-4.5" />
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-3xl font-black text-white tracking-tighter block">{kpi.value}</span>
                <span className="text-[10px] text-muted-foreground/80 font-mono flex items-center gap-1">
                  <TrendingUp className="size-3 text-secondary" />
                  {kpi.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ══ 3. 차트 분포 및 관리 패널 레이아웃 (2열) ══ */}
        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          {/* 트랙별 인원 분포 목업 차트 (1/3 영역) */}
          <section className="lg:col-span-1 p-6 rounded-2xl elevation-2 bg-card/50 border border-white/5 backdrop-blur-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
                <Layers className="size-4 text-primary" />
                <h3 className="font-bold text-white text-sm tracking-tight">트랙별 분포 통계</h3>
              </div>
              
              {/* 차트 시각적 영역 */}
              <div className="space-y-5 my-4">
                {trackDistribution.map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-white">{item.name}</span>
                      <span className="font-mono text-muted-foreground">{item.count}명 ({item.percentage}%)</span>
                    </div>
                    {/* 디자인 시스템 컬러 바 */}
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 text-center">
              <span className="text-[10px] text-muted-foreground/60 font-mono block">디자인 시스템 0.23 채도 동기화 차트</span>
            </div>
          </section>

          {/* 최근 등록 인원 및 활동 상태 테이블 (2/3 영역) - spec-table 규격 적용 */}
          <section className="lg:col-span-2 p-6 rounded-2xl elevation-2 bg-card/50 border border-white/5 backdrop-blur-md">
            <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <Users className="size-4 text-secondary" />
                <h3 className="font-bold text-white text-sm tracking-tight">신규 아기사자 가입 현황</h3>
              </div>
              <button className="text-[10px] font-mono font-bold text-primary flex items-center gap-1 hover:text-white transition-colors">
                <span>ALL MEMBERS</span>
                <ArrowUpRight className="size-3" />
              </button>
            </div>

            {/* 디자인 시스템 테이블 Wrapper */}
            <div className="rounded-xl overflow-hidden border border-white/5 bg-black/20">
              <table className="spec-table w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/5 font-mono text-[10px] text-muted-foreground/80 font-bold uppercase">
                    <th className="p-3">부원명</th>
                    <th className="p-3">소속 트랙</th>
                    <th className="p-3">직책</th>
                    <th className="p-3">가입일</th>
                    <th className="p-3 text-right">상태</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-medium text-white/90">
                  {recentMembers.map((member) => (
                    <tr key={member.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-3 font-semibold text-white">{member.name}</td>
                      <td className="p-3">
                        <span className="inline-flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            member.track === "프론트엔드" ? "bg-primary" : member.track === "백엔드" ? "bg-secondary" : "bg-gradient-to-r from-track-design to-track-design-end"
                          }`} />
                          {member.track}
                        </span>
                      </td>
                      <td className="p-3 text-muted-foreground">{member.role}</td>
                      <td className="p-3 text-muted-foreground font-mono">{member.date}</td>
                      <td className="p-3 text-right">
                        <Badge className={`${
                          member.status === "활성화" 
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                            : member.status === "대기중" 
                              ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" 
                              : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                        } text-[9px] font-bold px-2 py-0.5 rounded-full`}>
                          {member.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
