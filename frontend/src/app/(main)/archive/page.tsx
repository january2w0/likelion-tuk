"use client"

import { useState } from "react"
import { FileText, Image, Calendar, Download, Play, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const sessions = [
  {
    id: 1,
    title: "React 기초: 컴포넌트와 Props",
    track: "프론트엔드",
    date: "2024-04-15",
    presenter: "최프론트",
    description: "React의 핵심 개념인 컴포넌트와 Props에 대해 학습합니다.",
    materials: { pdf: true, video: true },
  },
  {
    id: 2,
    title: "useState와 useEffect 마스터하기",
    track: "프론트엔드",
    date: "2024-04-22",
    presenter: "최프론트",
    description: "React Hooks의 기본인 useState와 useEffect를 깊이 있게 다룹니다.",
    materials: { pdf: true, video: true },
  },
  {
    id: 3,
    title: "Node.js 서버 구축 기초",
    track: "백엔드",
    date: "2024-04-17",
    presenter: "정백엔드",
    description: "Express.js를 활용한 REST API 서버 구축 방법을 배웁니다.",
    materials: { pdf: true, video: false },
  },
  {
    id: 4,
    title: "데이터베이스 설계 원칙",
    track: "백엔드",
    date: "2024-04-24",
    presenter: "정백엔드",
    description: "효율적인 데이터베이스 스키마 설계 방법론을 학습합니다.",
    materials: { pdf: true, video: true },
  },
  {
    id: 5,
    title: "Figma 기초: 디자인 시스템 만들기",
    track: "기획/디자인",
    date: "2024-04-16",
    presenter: "한디자인",
    description: "Figma를 활용한 디자인 시스템 구축 방법을 배웁니다.",
    materials: { pdf: true, video: true },
  },
  {
    id: 6,
    title: "사용자 리서치 방법론",
    track: "기획/디자인",
    date: "2024-04-23",
    presenter: "한디자인",
    description: "효과적인 사용자 인터뷰와 설문 조사 방법을 학습합니다.",
    materials: { pdf: true, video: false },
  },
]

const activities = [
  {
    id: 1,
    title: "13기 OT",
    date: "2024-03-09",
    description: "13기 아기사자들의 첫 만남! 서로를 알아가는 시간을 가졌습니다.",
    type: "행사",
    images: 12,
  },
  {
    id: 2,
    title: "1차 네트워킹 데이",
    date: "2024-04-20",
    description: "트랙을 넘어 모든 부원들이 함께하는 네트워킹 시간을 가졌습니다.",
    type: "네트워킹",
    images: 24,
  },
  {
    id: 3,
    title: "봄 MT",
    date: "2024-05-04",
    description: "가평에서 1박 2일간 진행된 봄 MT! 다양한 레크레이션과 팀빌딩 활동을 했습니다.",
    type: "MT",
    images: 48,
  },
  {
    id: 4,
    title: "아이디어톤",
    date: "2024-06-15",
    description: "팀별로 서비스 아이디어를 발표하고 피드백을 주고받는 시간을 가졌습니다.",
    type: "대회",
    images: 18,
  },
  {
    id: 5,
    title: "중앙 해커톤 참가",
    date: "2024-07-27",
    description: "전국 멋사 부원들이 모인 중앙 해커톤에 참가하여 우수한 성적을 거뒀습니다.",
    type: "대회",
    images: 36,
  },
]

const trackColors: Record<string, string> = {
  "프론트엔드": "from-primary to-amber-500",
  "백엔드": "from-secondary to-emerald-500",
  "기획/디자인": "from-pink-500 to-rose-500",
}

const activityTypeColors: Record<string, string> = {
  "행사": "bg-primary/20 text-primary",
  "네트워킹": "bg-secondary/20 text-secondary",
  "MT": "bg-emerald-500/20 text-emerald-400",
  "대회": "bg-amber-500/20 text-amber-400",
}

export default function ArchivePage() {
  const [selectedTrack, setSelectedTrack] = useState("전체")
  const tracks = ["전체", "프론트엔드", "백엔드", "기획/디자인"]

  const filteredSessions =
    selectedTrack === "전체"
      ? sessions
      : sessions.filter((s) => s.track === selectedTrack)

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="gradient-text">아카이브</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            세션 자료와 활동 기록을 한눈에 확인하세요
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="sessions" className="max-w-5xl mx-auto">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="sessions" className="gap-2">
              <FileText className="w-4 h-4" />
              세션 자료
            </TabsTrigger>
            <TabsTrigger value="activities" className="gap-2">
              <Image className="w-4 h-4" />
              활동 기록
            </TabsTrigger>
          </TabsList>

          {/* Sessions Tab */}
          <TabsContent value="sessions">
            {/* Track Filter */}
            <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">
              {tracks.map((track) => (
                <Button
                  key={track}
                  variant={selectedTrack === track ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTrack(track)}
                  className={
                    selectedTrack === track
                      ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground"
                      : "glass"
                  }
                >
                  {track}
                </Button>
              ))}
            </div>

            {/* Sessions List */}
            <div className="space-y-4">
              {filteredSessions.map((session) => (
                <div
                  key={session.id}
                  className="group p-6 rounded-2xl glass hover:glow-orange transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    {/* Track Badge */}
                    <div className={`w-1 h-full sm:w-auto sm:h-16 rounded-full bg-gradient-to-b sm:bg-gradient-to-r ${trackColors[session.track]} hidden sm:block`} />
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">
                          {session.track}
                        </Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {session.date}
                        </span>
                      </div>
                      <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                        {session.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {session.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        발표자: {session.presenter}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      {session.materials.pdf && (
                        <Button variant="outline" size="sm" className="glass gap-2">
                          <Download className="w-4 h-4" />
                          PDF
                        </Button>
                      )}
                      {session.materials.video && (
                        <Button variant="outline" size="sm" className="glass gap-2">
                          <Play className="w-4 h-4" />
                          영상
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Activities Tab */}
          <TabsContent value="activities">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary" />

              {/* Activities */}
              <div className="space-y-8">
                {activities.map((activity, index) => (
                  <div
                    key={activity.id}
                    className={`relative flex items-center gap-8 ${
                      index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                    }`}
                  >
                    {/* Content */}
                    <div className={`flex-1 ml-12 sm:ml-0 ${index % 2 === 0 ? "sm:pr-12" : "sm:pl-12"}`}>
                      <div
                        className={`p-6 rounded-2xl glass hover:glow-orange transition-all duration-300 ${
                          index % 2 === 0 ? "sm:text-right" : "sm:text-left"
                        }`}
                      >
                        <div className={`flex items-center gap-2 mb-3 ${index % 2 === 0 ? "sm:justify-end" : ""}`}>
                          <Badge className={activityTypeColors[activity.type]}>
                            {activity.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {activity.date}
                          </span>
                        </div>
                        <h3 className="font-semibold text-lg mb-2">{activity.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {activity.description}
                        </p>
                        <Button variant="ghost" size="sm" className="gap-1 p-0 h-auto text-primary">
                          사진 {activity.images}장 보기
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Center Dot */}
                    <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gradient-to-r from-primary to-secondary" />

                    {/* Spacer */}
                    <div className="hidden sm:block flex-1" />
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
