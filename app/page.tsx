'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible'
import {
  HiOutlineChartBar,
  HiOutlineClock,
  HiOutlineArrowPath,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlineArrowDown,
  HiOutlineDocumentArrowDown,
  HiOutlineLightBulb,
  HiOutlineBeaker,
  HiOutlineExclamationTriangle,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineArrowRight,
  HiOutlineBolt,
  HiOutlineRocketLaunch,
  HiOutlineSquares2X2,
  HiOutlineArrowTrendingUp,
  HiOutlineInformationCircle,
} from 'react-icons/hi2'
import { FiTarget, FiActivity, FiLayers, FiZap } from 'react-icons/fi'

// ──────────────────────────────────────────────────
// Theme
// ──────────────────────────────────────────────────

const THEME_VARS: React.CSSProperties & Record<string, string> = {
  '--background': '150 30% 4%',
  '--foreground': '120 15% 95%',
  '--card': '150 30% 6%',
  '--card-foreground': '120 15% 95%',
  '--popover': '150 30% 9%',
  '--popover-foreground': '120 15% 95%',
  '--primary': '120 15% 95%',
  '--primary-foreground': '150 30% 10%',
  '--secondary': '150 25% 12%',
  '--secondary-foreground': '120 15% 95%',
  '--accent': '142 60% 35%',
  '--accent-foreground': '120 15% 98%',
  '--destructive': '0 63% 31%',
  '--destructive-foreground': '120 15% 98%',
  '--muted': '150 22% 15%',
  '--muted-foreground': '120 12% 60%',
  '--border': '150 22% 15%',
  '--input': '150 22% 20%',
  '--ring': '142 60% 35%',
  '--chart-1': '142 70% 40%',
  '--chart-2': '160 60% 40%',
  '--chart-3': '100 55% 45%',
  '--chart-4': '180 55% 45%',
  '--chart-5': '80 60% 50%',
  '--sidebar-background': '150 30% 5%',
  '--sidebar-foreground': '120 15% 95%',
  '--sidebar-border': '150 22% 12%',
  '--sidebar-primary': '142 60% 35%',
  '--sidebar-accent': '150 22% 12%',
  '--radius': '0.625rem',
}

// ──────────────────────────────────────────────────
// Constants
// ──────────────────────────────────────────────────

const MANAGER_AGENT_ID = '69a111cd65fa13d86075de65'

const B2B_TEMPLATE = [
  { name: 'Visitor', volume: 10000, conversionRate: 100 },
  { name: 'Lead', volume: 500, conversionRate: 5 },
  { name: 'MQL', volume: 150, conversionRate: 30 },
  { name: 'SQL', volume: 60, conversionRate: 40 },
  { name: 'Opportunity', volume: 30, conversionRate: 50 },
  { name: 'Closed Won', volume: 12, conversionRate: 40 },
]

const TIME_PERIODS = ['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025', 'H1 2025', 'H2 2025', 'Full Year 2025']
const INDUSTRIES = ['SaaS', 'Fintech', 'Healthcare', 'E-commerce', 'MarTech', 'Other']

const LOADING_MESSAGES = [
  'Analyzing funnel stages...',
  'Calculating conversion benchmarks...',
  'Identifying optimization opportunities...',
  'Generating experiment ideas...',
  'Compiling comprehensive report...',
]

const SAMPLE_RESULT = {
  executive_summary: 'Your B2B SaaS funnel shows a **critical bottleneck** at the Visitor-to-Lead stage with only 5% conversion, well below the 8-12% industry benchmark. The overall funnel converts at 0.12%, indicating significant room for improvement. The MQL-to-SQL and SQL-to-Opportunity stages perform well against benchmarks, suggesting strong qualification processes. Priority should be given to top-of-funnel lead capture optimization.',
  funnel_health_score: 58,
  funnel_health_label: 'Needs Attention',
  performance_summary: {
    overall_conversion_rate: 0.12,
    total_top_volume: 10000,
    total_bottom_volume: 12,
    stages: [
      { stage_name: 'Visitor', volume: 10000, conversion_rate: 100, drop_off_percentage: 0, benchmark_rate: 100, benchmark_status: 'At Benchmark' },
      { stage_name: 'Lead', volume: 500, conversion_rate: 5, drop_off_percentage: 95, benchmark_rate: 10, benchmark_status: 'Below Benchmark' },
      { stage_name: 'MQL', volume: 150, conversion_rate: 30, drop_off_percentage: 70, benchmark_rate: 25, benchmark_status: 'Above Benchmark' },
      { stage_name: 'SQL', volume: 60, conversion_rate: 40, drop_off_percentage: 60, benchmark_rate: 35, benchmark_status: 'Above Benchmark' },
      { stage_name: 'Opportunity', volume: 30, conversion_rate: 50, drop_off_percentage: 50, benchmark_rate: 45, benchmark_status: 'Above Benchmark' },
      { stage_name: 'Closed Won', volume: 12, conversion_rate: 40, drop_off_percentage: 60, benchmark_rate: 30, benchmark_status: 'Above Benchmark' },
    ],
  },
  strategic_opportunities: [
    {
      priority: 'Critical',
      title: 'Visitor-to-Lead Conversion Overhaul',
      stage_name: 'Visitor to Lead',
      diagnosis: 'Conversion rate of 5% is 50% below the industry benchmark of 10%. This represents the single largest volume leak in the funnel with 9,500 visitors lost.',
      recommendation: 'Implement multi-step lead magnets, optimize landing page CTAs, add exit-intent popups, and A/B test value propositions. Consider offering ungated content with soft opt-ins.',
      expected_impact: 'Increasing to 8% would yield 300 additional leads per period (+60%)',
      timeline: '4-6 weeks',
    },
    {
      priority: 'High',
      title: 'Lead Nurture Sequence Enhancement',
      stage_name: 'Lead to MQL',
      diagnosis: 'While 30% Lead-to-MQL is above benchmark, the absolute volume loss of 350 leads per period warrants attention given the top-of-funnel constraints.',
      recommendation: 'Develop segmented nurture campaigns, implement lead scoring refinement, and create stage-specific content that accelerates qualification.',
      expected_impact: 'Improving to 35% would yield 25 additional MQLs per period',
      timeline: '3-4 weeks',
    },
    {
      priority: 'Moderate',
      title: 'Deal Velocity Acceleration',
      stage_name: 'Opportunity to Close',
      diagnosis: 'Close rate of 40% is strong but deals may be taking too long in pipeline, reducing quarterly throughput.',
      recommendation: 'Implement mutual action plans, standardize proposal templates, and create ROI calculators for prospects.',
      expected_impact: 'Reducing sales cycle by 15% could increase quarterly closed deals by 2-3',
      timeline: '6-8 weeks',
    },
  ],
  experiment_playbook: [
    {
      stage_name: 'Visitor to Lead',
      experiments: [
        {
          title: 'Interactive ROI Calculator vs. Static Whitepaper',
          hypothesis: 'An interactive ROI calculator will convert 40% more visitors than a static whitepaper download because it provides immediate, personalized value.',
          test_design: 'A/B test: 50% traffic to calculator CTA, 50% to whitepaper CTA. Run for 2 weeks with minimum 500 visitors per variant.',
          effort_level: 'Medium',
          expected_impact: 'Potential 2-3% lift in visitor-to-lead conversion',
          priority: 'High',
        },
        {
          title: 'Social Proof Banner Test',
          hypothesis: 'Adding customer logos and a real-time signup counter above the fold will increase trust and conversions by 15-20%.',
          test_design: 'Show social proof banner to 50% of visitors. Measure form submission rate over 10 days.',
          effort_level: 'Low',
          expected_impact: '1-2% conversion rate improvement',
          priority: 'High',
        },
      ],
    },
    {
      stage_name: 'Lead to MQL',
      experiments: [
        {
          title: 'Behavioral Scoring vs. Demographic Scoring',
          hypothesis: 'Scoring leads on engagement behavior (page views, email clicks, content downloads) will produce 25% higher quality MQLs than demographic-only scoring.',
          test_design: 'Split leads into two scoring models for 30 days. Compare MQL-to-SQL conversion rates.',
          effort_level: 'High',
          expected_impact: 'Better MQL quality leading to 5-10% SQL conversion improvement',
          priority: 'Medium',
        },
      ],
    },
  ],
  top_actions: [
    'Redesign landing page CTAs and implement A/B testing framework for visitor-to-lead conversion',
    'Deploy interactive content (ROI calculators, assessments) to replace passive lead magnets',
    'Implement behavioral lead scoring to improve MQL quality and downstream conversion rates',
  ],
  quick_wins: [
    'Add exit-intent popup with 10% discount offer',
    'Add social proof badges to landing pages',
    'Simplify lead capture form from 6 fields to 3',
    'Add live chat widget for high-intent pages',
  ],
}

// ──────────────────────────────────────────────────
// TypeScript interfaces
// ──────────────────────────────────────────────────

interface FunnelStage {
  name: string
  volume: number
  conversionRate: number
}

interface StagePerformance {
  stage_name: string
  volume: number
  conversion_rate: number
  drop_off_percentage: number
  benchmark_rate: number
  benchmark_status: string
}

interface PerformanceSummary {
  overall_conversion_rate: number
  total_top_volume: number
  total_bottom_volume: number
  stages: StagePerformance[]
}

interface StrategicOpportunity {
  priority: string
  title: string
  stage_name: string
  diagnosis: string
  recommendation: string
  expected_impact: string
  timeline: string
}

interface Experiment {
  title: string
  hypothesis: string
  test_design: string
  effort_level: string
  expected_impact: string
  priority: string
}

interface ExperimentPlaybook {
  stage_name: string
  experiments: Experiment[]
}

interface AnalysisResult {
  executive_summary: string
  funnel_health_score: number
  funnel_health_label: string
  performance_summary: PerformanceSummary
  strategic_opportunities: StrategicOpportunity[]
  experiment_playbook: ExperimentPlaybook[]
  top_actions: string[]
  quick_wins: string[]
}

interface AnalysisHistory {
  id: string
  date: string
  healthScore: number
  healthLabel: string
  stageCount: number
  stages: FunnelStage[]
  timePeriod: string
  industry: string
  result: AnalysisResult
  pdfUrl?: string
}

// ──────────────────────────────────────────────────
// ErrorBoundary
// ──────────────────────────────────────────────────

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm"
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

// ──────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-2">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### '))
          return <h4 key={i} className="font-semibold text-sm mt-3 mb-1">{line.slice(4)}</h4>
        if (line.startsWith('## '))
          return <h3 key={i} className="font-semibold text-base mt-3 mb-1">{line.slice(3)}</h3>
        if (line.startsWith('# '))
          return <h2 key={i} className="font-bold text-lg mt-4 mb-2">{line.slice(2)}</h2>
        if (line.startsWith('- ') || line.startsWith('* '))
          return <li key={i} className="ml-4 list-disc text-sm">{formatInline(line.slice(2))}</li>
        if (/^\d+\.\s/.test(line))
          return <li key={i} className="ml-4 list-decimal text-sm">{formatInline(line.replace(/^\d+\.\s/, ''))}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm leading-relaxed">{formatInline(line)}</p>
      })}
    </div>
  )
}

function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold">{part}</strong> : part
  )
}

function getHealthColor(score: number): string {
  if (score > 70) return 'hsl(142 70% 40%)'
  if (score >= 40) return 'hsl(45 90% 50%)'
  return 'hsl(0 63% 45%)'
}

function getHealthBg(score: number): string {
  if (score > 70) return 'bg-green-900/40 text-green-300 border-green-700/50'
  if (score >= 40) return 'bg-yellow-900/40 text-yellow-300 border-yellow-700/50'
  return 'bg-red-900/40 text-red-300 border-red-700/50'
}

function getPriorityBadge(priority: string) {
  const p = (priority ?? '').toLowerCase()
  if (p === 'critical') return 'bg-red-900/50 text-red-300 border-red-700/50'
  if (p === 'high') return 'bg-orange-900/50 text-orange-300 border-orange-700/50'
  if (p === 'moderate' || p === 'medium') return 'bg-blue-900/50 text-blue-300 border-blue-700/50'
  return 'bg-slate-800/50 text-slate-300 border-slate-600/50'
}

function getEffortBadge(effort: string) {
  const e = (effort ?? '').toLowerCase()
  if (e === 'low') return 'bg-green-900/50 text-green-300 border-green-700/50'
  if (e === 'medium') return 'bg-yellow-900/50 text-yellow-300 border-yellow-700/50'
  if (e === 'high') return 'bg-red-900/50 text-red-300 border-red-700/50'
  return 'bg-slate-800/50 text-slate-300 border-slate-600/50'
}

function getBenchmarkBadge(status: string) {
  const s = (status ?? '').toLowerCase()
  if (s.includes('above')) return 'bg-green-900/50 text-green-300 border-green-700/50'
  if (s.includes('at')) return 'bg-blue-900/50 text-blue-300 border-blue-700/50'
  if (s.includes('below')) return 'bg-red-900/50 text-red-300 border-red-700/50'
  return 'bg-slate-800/50 text-slate-300 border-slate-600/50'
}

// ──────────────────────────────────────────────────
// Sub-components
// ──────────────────────────────────────────────────

function FunnelVisualization({ stages }: { stages: StagePerformance[] }) {
  const safeStages = Array.isArray(stages) ? stages : []
  const maxVol = Math.max(...safeStages.map(s => s?.volume ?? 0), 1)

  const colors = [
    'from-emerald-500/80 to-emerald-600/60',
    'from-teal-500/80 to-teal-600/60',
    'from-cyan-500/80 to-cyan-600/60',
    'from-sky-500/80 to-sky-600/60',
    'from-blue-500/80 to-blue-600/60',
    'from-indigo-500/80 to-indigo-600/60',
    'from-violet-500/80 to-violet-600/60',
    'from-purple-500/80 to-purple-600/60',
  ]

  return (
    <div className="flex flex-col items-center gap-0 py-4">
      {safeStages.map((stage, idx) => {
        const widthPct = Math.max(((stage?.volume ?? 0) / maxVol) * 100, 14)
        const colorClass = colors[idx % colors.length]
        return (
          <React.Fragment key={idx}>
            <div
              className={`bg-gradient-to-r ${colorClass} rounded-[10px] flex items-center justify-between px-4 py-3 transition-all duration-500 backdrop-blur-sm border border-white/10`}
              style={{ width: `${widthPct}%`, minWidth: '200px' }}
            >
              <span className="text-white text-sm font-medium truncate">{stage?.stage_name ?? 'Unknown'}</span>
              <span className="text-white/90 text-sm font-semibold ml-2 tabular-nums">{(stage?.volume ?? 0).toLocaleString()}</span>
            </div>
            {idx < safeStages.length - 1 && (
              <div className="flex flex-col items-center py-1">
                <HiOutlineArrowDown className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground tabular-nums">{stage?.conversion_rate ?? 0}% conv.</span>
              </div>
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}

function HealthScoreBanner({ score, label }: { score: number; label: string }) {
  const healthColor = getHealthColor(score)
  const healthBg = getHealthBg(score)

  return (
    <div className="relative overflow-hidden rounded-[10px] border border-border p-6 bg-card">
      <div className="absolute inset-0 opacity-10" style={{ background: `radial-gradient(ellipse at 30% 50%, ${healthColor}, transparent 70%)` }} />
      <div className="relative flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-6">
          <div className="relative">
            <svg width="96" height="96" viewBox="0 0 100 100" className="-rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(150 22% 15%)" strokeWidth="8" />
              <circle cx="50" cy="50" r="42" fill="none" stroke={healthColor} strokeWidth="8" strokeLinecap="round" strokeDasharray={`${(score / 100) * 264} 264`} />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold" style={{ color: healthColor }}>{score}</span>
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Funnel Health Score</p>
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium border ${healthBg}`}>
              {score > 70 ? <HiOutlineCheckCircle className="w-4 h-4" /> : score >= 40 ? <HiOutlineExclamationTriangle className="w-4 h-4" /> : <HiOutlineXCircle className="w-4 h-4" />}
              {label ?? 'Unknown'}
            </div>
          </div>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-xs text-muted-foreground mb-1">Score Range</p>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-xs"><span className="w-2 h-2 rounded-full bg-red-500 inline-block" /> 0-39</span>
            <span className="flex items-center gap-1 text-xs"><span className="w-2 h-2 rounded-full bg-yellow-500 inline-block" /> 40-70</span>
            <span className="flex items-center gap-1 text-xs"><span className="w-2 h-2 rounded-full bg-green-500 inline-block" /> 71-100</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function OpportunityCard({ opp }: { opp: StrategicOpportunity }) {
  const topColor = (opp?.priority ?? '').toLowerCase() === 'critical' ? 'bg-red-500' : (opp?.priority ?? '').toLowerCase() === 'high' ? 'bg-orange-500' : 'bg-blue-500'
  return (
    <Card className="border-border bg-card overflow-hidden">
      <div className={`h-1 w-full ${topColor}`} />
      <CardContent className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <h4 className="font-semibold text-sm text-foreground">{opp?.title ?? 'Untitled'}</h4>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap ${getPriorityBadge(opp?.priority ?? '')}`}>
            {opp?.priority ?? 'N/A'}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <FiTarget className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{opp?.stage_name ?? 'Unknown stage'}</span>
        </div>
        <div className="space-y-2">
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">Diagnosis</p>
            <p className="text-sm leading-relaxed">{opp?.diagnosis ?? ''}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">Recommendation</p>
            <p className="text-sm leading-relaxed">{opp?.recommendation ?? ''}</p>
          </div>
          <div className="flex flex-wrap gap-4 pt-1">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Expected Impact</p>
              <p className="text-sm text-green-400">{opp?.expected_impact ?? 'N/A'}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground">Timeline</p>
              <p className="text-sm">{opp?.timeline ?? 'N/A'}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ExperimentCard({ exp }: { exp: Experiment }) {
  return (
    <div className="p-4 rounded-[10px] bg-secondary/50 border border-border space-y-3">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <h5 className="font-medium text-sm text-foreground">{exp?.title ?? 'Untitled'}</h5>
        <div className="flex gap-1.5 flex-shrink-0">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getPriorityBadge(exp?.priority ?? '')}`}>
            {exp?.priority ?? 'N/A'}
          </span>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getEffortBadge(exp?.effort_level ?? '')}`}>
            {exp?.effort_level ?? 'N/A'} effort
          </span>
        </div>
      </div>
      <div>
        <p className="text-xs font-medium text-muted-foreground mb-1">Hypothesis</p>
        <p className="text-sm leading-relaxed">{exp?.hypothesis ?? ''}</p>
      </div>
      <div>
        <p className="text-xs font-medium text-muted-foreground mb-1">Test Design</p>
        <p className="text-sm leading-relaxed">{exp?.test_design ?? ''}</p>
      </div>
      <div>
        <p className="text-xs font-medium text-muted-foreground">Expected Impact</p>
        <p className="text-sm text-green-400">{exp?.expected_impact ?? 'N/A'}</p>
      </div>
    </div>
  )
}

function LoadingOverlay() {
  const [msgIdx, setMsgIdx] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx(prev => (prev + 1) % LOADING_MESSAGES.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-[10px] p-8 max-w-sm w-full mx-4 text-center space-y-5">
        <div className="flex justify-center">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-4 border-muted" />
            <div className="absolute inset-0 rounded-full border-4 border-t-green-500 animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <FiActivity className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-1">Analyzing Your Funnel</h3>
          <p className="text-sm text-muted-foreground">{LOADING_MESSAGES[msgIdx]}</p>
        </div>
        <div className="flex justify-center gap-1.5">
          {LOADING_MESSAGES.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full transition-colors duration-300 ${i === msgIdx ? 'bg-green-500' : 'bg-muted'}`} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ──────────────────────────────────────────────────
// Main Page
// ──────────────────────────────────────────────────

export default function Page() {
  // Navigation
  const [activeNav, setActiveNav] = useState<'dashboard' | 'history'>('dashboard')
  const [view, setView] = useState<'input' | 'results'>('input')

  // Form state
  const [stages, setStages] = useState<FunnelStage[]>([
    { name: '', volume: 0, conversionRate: 0 },
    { name: '', volume: 0, conversionRate: 0 },
  ])
  const [timePeriod, setTimePeriod] = useState('Q1 2025')
  const [industry, setIndustry] = useState('SaaS')

  // Agent state
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [pdfUrl, setPdfUrl] = useState<string | null>(null)
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)

  // History
  const [history, setHistory] = useState<AnalysisHistory[]>([])

  // Sample data toggle
  const [showSample, setShowSample] = useState(false)

  // Experiment collapsible states
  const [expandedPlaybook, setExpandedPlaybook] = useState<Record<number, boolean>>({})

  // Sidebar collapsed state
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  // Track if sample data was used so we know not to persist it
  const [isSampleView, setIsSampleView] = useState(false)

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('funneliq_history')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) setHistory(parsed)
      }
    } catch {
      // ignore parse errors
    }
  }, [])

  // Handle sample data toggle
  useEffect(() => {
    if (showSample) {
      if (view === 'input') {
        setStages(B2B_TEMPLATE.map(s => ({ ...s })))
        setTimePeriod('Q1 2025')
        setIndustry('SaaS')
      }
      if (!analysisResult || isSampleView) {
        setAnalysisResult(SAMPLE_RESULT as AnalysisResult)
        setPdfUrl(null)
        setIsSampleView(true)
        if (view === 'input') {
          setView('results')
        }
      }
    } else {
      if (isSampleView) {
        setAnalysisResult(null)
        setPdfUrl(null)
        setIsSampleView(false)
        setView('input')
        setStages([
          { name: '', volume: 0, conversionRate: 0 },
          { name: '', volume: 0, conversionRate: 0 },
        ])
      }
    }
  }, [showSample])

  const addStage = useCallback(() => {
    setStages(prev => [...prev, { name: '', volume: 0, conversionRate: 0 }])
  }, [])

  const removeStage = useCallback((idx: number) => {
    setStages(prev => prev.length > 2 ? prev.filter((_, i) => i !== idx) : prev)
  }, [])

  const updateStage = useCallback((idx: number, field: keyof FunnelStage, value: string | number) => {
    setStages(prev => prev.map((s, i) => i === idx ? { ...s, [field]: value } : s))
  }, [])

  const loadTemplate = useCallback(() => {
    setStages(B2B_TEMPLATE.map(s => ({ ...s })))
  }, [])

  const validateForm = useCallback((): string | null => {
    for (let i = 0; i < stages.length; i++) {
      if (!stages[i].name.trim()) return `Stage ${i + 1}: Name is required`
      if (stages[i].volume <= 0) return `Stage ${i + 1}: Volume must be greater than 0`
      if (stages[i].conversionRate < 0 || stages[i].conversionRate > 100) return `Stage ${i + 1}: Conversion rate must be between 0 and 100`
    }
    return null
  }, [stages])

  const analyzeFunnel = useCallback(async () => {
    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }

    setLoading(true)
    setError(null)
    setActiveAgentId(MANAGER_AGENT_ID)
    setIsSampleView(false)

    const message = `Analyze the following B2B funnel data:
Time Period: ${timePeriod}
Industry: ${industry}

Funnel Stages:
${stages.map((s, i) => `${i + 1}. ${s.name}: Volume=${s.volume}, Conversion Rate=${s.conversionRate}%`).join('\n')}

Please provide a comprehensive funnel performance analysis including health scoring, strategic opportunities, and experiment recommendations.`

    try {
      const result = await callAIAgent(message, MANAGER_AGENT_ID)

      if (result.success) {
        let parsedResult = result?.response?.result
        if (typeof parsedResult === 'string') {
          try { parsedResult = JSON.parse(parsedResult) } catch { /* leave as-is */ }
        }

        const analysisData: AnalysisResult = {
          executive_summary: parsedResult?.executive_summary ?? '',
          funnel_health_score: typeof parsedResult?.funnel_health_score === 'number' ? parsedResult.funnel_health_score : 0,
          funnel_health_label: parsedResult?.funnel_health_label ?? 'Unknown',
          performance_summary: {
            overall_conversion_rate: parsedResult?.performance_summary?.overall_conversion_rate ?? 0,
            total_top_volume: parsedResult?.performance_summary?.total_top_volume ?? 0,
            total_bottom_volume: parsedResult?.performance_summary?.total_bottom_volume ?? 0,
            stages: Array.isArray(parsedResult?.performance_summary?.stages) ? parsedResult.performance_summary.stages : [],
          },
          strategic_opportunities: Array.isArray(parsedResult?.strategic_opportunities) ? parsedResult.strategic_opportunities : [],
          experiment_playbook: Array.isArray(parsedResult?.experiment_playbook) ? parsedResult.experiment_playbook : [],
          top_actions: Array.isArray(parsedResult?.top_actions) ? parsedResult.top_actions : [],
          quick_wins: Array.isArray(parsedResult?.quick_wins) ? parsedResult.quick_wins : [],
        }

        setAnalysisResult(analysisData)

        // PDF URL
        const artifacts = result?.module_outputs?.artifact_files
        const newPdfUrl = Array.isArray(artifacts) && artifacts.length > 0 ? (artifacts[0]?.file_url ?? null) : null
        setPdfUrl(newPdfUrl)

        // Save to history
        const entryId = Date.now().toString(36) + Math.random().toString(36).substring(2, 9)
        const newEntry: AnalysisHistory = {
          id: entryId,
          date: new Date().toISOString(),
          healthScore: analysisData.funnel_health_score,
          healthLabel: analysisData.funnel_health_label,
          stageCount: stages.length,
          stages: stages.map(s => ({ ...s })),
          timePeriod,
          industry,
          result: analysisData,
          pdfUrl: newPdfUrl ?? undefined,
        }

        setHistory(prev => {
          const updated = [newEntry, ...prev].slice(0, 20)
          try { localStorage.setItem('funneliq_history', JSON.stringify(updated)) } catch { /* ignore */ }
          return updated
        })

        setView('results')
        setExpandedPlaybook({})
      } else {
        setError(result?.error ?? 'Analysis failed. Please try again.')
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unexpected error occurred.')
    } finally {
      setLoading(false)
      setActiveAgentId(null)
    }
  }, [stages, timePeriod, industry, validateForm])

  const startNewAnalysis = useCallback(() => {
    setView('input')
    setAnalysisResult(null)
    setPdfUrl(null)
    setError(null)
    setExpandedPlaybook({})
    setIsSampleView(false)
    setShowSample(false)
  }, [])

  const loadFromHistory = useCallback((entry: AnalysisHistory) => {
    setAnalysisResult(entry.result)
    setPdfUrl(entry.pdfUrl ?? null)
    setStages(Array.isArray(entry.stages) ? entry.stages.map(s => ({ ...s })) : [])
    setTimePeriod(entry.timePeriod ?? 'Q1 2025')
    setIndustry(entry.industry ?? 'SaaS')
    setView('results')
    setActiveNav('dashboard')
    setExpandedPlaybook({})
    setIsSampleView(false)
  }, [])

  // Safe accessors for result data
  const safeStages = Array.isArray(analysisResult?.performance_summary?.stages) ? analysisResult!.performance_summary.stages : []
  const safeOpportunities = Array.isArray(analysisResult?.strategic_opportunities) ? analysisResult!.strategic_opportunities : []
  const safePlaybook = Array.isArray(analysisResult?.experiment_playbook) ? analysisResult!.experiment_playbook : []
  const safeActions = Array.isArray(analysisResult?.top_actions) ? analysisResult!.top_actions : []
  const safeQuickWins = Array.isArray(analysisResult?.quick_wins) ? analysisResult!.quick_wins : []

  return (
    <ErrorBoundary>
      <div style={THEME_VARS} className="min-h-screen bg-background text-foreground font-sans flex">
        {loading && <LoadingOverlay />}

        {/* ── Sidebar ── */}
        <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} flex-shrink-0 border-r border-border flex flex-col transition-all duration-300 h-screen sticky top-0`} style={{ background: 'hsl(150 30% 5%)' }}>
          {/* Logo */}
          <div className="p-4 border-b border-border flex items-center gap-3">
            <div className="w-8 h-8 rounded-[10px] flex items-center justify-center flex-shrink-0" style={{ background: 'hsl(142 60% 35%)' }}>
              <FiLayers className="w-4 h-4 text-white" />
            </div>
            {!sidebarCollapsed && (
              <div>
                <h1 className="text-base font-bold tracking-tight text-foreground">FunnelIQ</h1>
                <p className="text-[10px] text-muted-foreground tracking-widest uppercase">Analytics</p>
              </div>
            )}
          </div>

          {/* Nav */}
          <nav className="flex-1 p-3 space-y-1">
            <button
              onClick={() => { setActiveNav('dashboard') }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm font-medium transition-colors ${activeNav === 'dashboard' ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'}`}
            >
              <HiOutlineChartBar className="w-5 h-5 flex-shrink-0" />
              {!sidebarCollapsed && <span>Dashboard</span>}
            </button>
            <button
              onClick={() => setActiveNav('history')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm font-medium transition-colors ${activeNav === 'history' ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'}`}
            >
              <HiOutlineClock className="w-5 h-5 flex-shrink-0" />
              {!sidebarCollapsed && <span>History</span>}
              {!sidebarCollapsed && history.length > 0 && (
                <span className="ml-auto text-xs bg-muted px-1.5 py-0.5 rounded-full tabular-nums">{history.length}</span>
              )}
            </button>
          </nav>

          {/* Agent status */}
          {!sidebarCollapsed && (
            <div className="p-3 border-t border-border">
              <div className="rounded-[10px] bg-secondary/50 p-3 space-y-2">
                <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Agents</p>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${activeAgentId === MANAGER_AGENT_ID ? 'bg-green-500 animate-pulse' : 'bg-muted-foreground/40'}`} />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-foreground truncate">Funnel Coordinator</p>
                      <p className="text-[10px] text-muted-foreground">Orchestrates analysis</p>
                    </div>
                  </div>
                  <Separator className="my-1" />
                  <p className="text-[10px] text-muted-foreground leading-relaxed">Sub-agents: Performance Analyst, Optimization Strategist, Experiment Designer</p>
                </div>
              </div>
            </div>
          )}

          {/* Collapse */}
          <div className="p-3 border-t border-border">
            <button
              onClick={() => setSidebarCollapsed(prev => !prev)}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-[10px] text-muted-foreground hover:text-foreground hover:bg-secondary/50 text-xs transition-colors"
            >
              {sidebarCollapsed ? <HiOutlineArrowRight className="w-4 h-4" /> : <span className="flex items-center gap-1.5"><HiOutlineSquares2X2 className="w-3.5 h-3.5" /> Collapse</span>}
            </button>
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
          {/* Top bar */}
          <header className="h-14 border-b border-border flex items-center justify-between px-6 flex-shrink-0 bg-card/50 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <h2 className="text-sm font-semibold text-foreground">
                {activeNav === 'history' ? 'Analysis History' : view === 'results' ? 'Analysis Report' : 'Funnel Analysis'}
              </h2>
              {view === 'results' && activeNav === 'dashboard' && analysisResult && (
                <Badge variant="outline" className="text-xs">{timePeriod} / {industry}</Badge>
              )}
            </div>
            <div className="flex items-center gap-3">
              <Label htmlFor="sample-toggle" className="text-xs text-muted-foreground cursor-pointer select-none">Sample Data</Label>
              <Switch id="sample-toggle" checked={showSample} onCheckedChange={setShowSample} />
            </div>
          </header>

          {/* Content area */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6 max-w-5xl mx-auto w-full">

              {/* ── HISTORY VIEW ── */}
              {activeNav === 'history' && (
                <div className="space-y-4">
                  {history.length === 0 ? (
                    <Card className="border-border bg-card">
                      <CardContent className="p-12 text-center space-y-3">
                        <HiOutlineClock className="w-12 h-12 text-muted-foreground mx-auto" />
                        <h3 className="font-semibold text-foreground">No analyses yet</h3>
                        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                          Head to the Dashboard to run your first funnel analysis. Your results will appear here for easy reference.
                        </p>
                        <Button
                          variant="outline"
                          onClick={() => { setActiveNav('dashboard'); setView('input') }}
                          className="mt-2"
                        >
                          <HiOutlineArrowRight className="w-4 h-4 mr-2" />
                          Go to Dashboard
                        </Button>
                      </CardContent>
                    </Card>
                  ) : (
                    history.map(entry => (
                      <Card
                        key={entry.id}
                        className="border-border bg-card cursor-pointer hover:bg-secondary/30 transition-colors"
                        onClick={() => loadFromHistory(entry)}
                      >
                        <CardContent className="p-4 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4 min-w-0">
                            <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center text-sm font-bold flex-shrink-0 ${getHealthBg(entry.healthScore)}`}>
                              {entry.healthScore}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-foreground truncate">
                                {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                              </p>
                              <p className="text-xs text-muted-foreground truncate">
                                {entry.stageCount} stages | {entry.timePeriod} | {entry.industry}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <Badge variant="outline" className={`text-xs ${getHealthBg(entry.healthScore)}`}>
                              {entry.healthLabel}
                            </Badge>
                            <HiOutlineArrowRight className="w-4 h-4 text-muted-foreground" />
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              )}

              {/* ── DASHBOARD INPUT VIEW ── */}
              {activeNav === 'dashboard' && view === 'input' && (
                <div className="space-y-6">
                  {/* Header */}
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold text-foreground">Build Your Funnel</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">Define your sales or marketing funnel stages with volume and conversion data. Our AI will analyze performance, identify bottlenecks, and suggest experiments.</p>
                  </div>

                  {/* Error */}
                  {error && (
                    <div className="rounded-[10px] border border-red-700/50 bg-red-900/20 p-4 flex items-start gap-3">
                      <HiOutlineExclamationTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm text-red-300">{error}</p>
                      </div>
                      <button onClick={() => setError(null)} className="text-red-400 hover:text-red-300">
                        <HiOutlineXCircle className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* Template */}
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={loadTemplate} className="text-sm">
                      <HiOutlineRocketLaunch className="w-4 h-4 mr-2" />
                      Use B2B Template
                    </Button>
                  </div>

                  {/* Funnel Stage Builder */}
                  <Card className="border-border bg-card">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-semibold flex items-center gap-2">
                        <FiLayers className="w-4 h-4" style={{ color: 'hsl(142 60% 35%)' }} />
                        Funnel Stages
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="grid grid-cols-[1fr_120px_120px_40px] gap-3 px-1">
                        <span className="text-xs font-medium text-muted-foreground">Stage Name</span>
                        <span className="text-xs font-medium text-muted-foreground">Volume</span>
                        <span className="text-xs font-medium text-muted-foreground">Conv. Rate %</span>
                        <span />
                      </div>

                      {stages.map((stage, idx) => (
                        <div key={idx} className="relative">
                          <div className="grid grid-cols-[1fr_120px_120px_40px] gap-3 items-center">
                            <Input
                              placeholder={`Stage ${idx + 1} name`}
                              value={stage.name}
                              onChange={(e) => updateStage(idx, 'name', e.target.value)}
                              className="bg-input border-border text-sm"
                            />
                            <Input
                              type="number"
                              placeholder="0"
                              value={stage.volume || ''}
                              onChange={(e) => updateStage(idx, 'volume', parseInt(e.target.value) || 0)}
                              min={0}
                              className="bg-input border-border text-sm"
                            />
                            <Input
                              type="number"
                              placeholder="0"
                              value={stage.conversionRate || ''}
                              onChange={(e) => updateStage(idx, 'conversionRate', parseFloat(e.target.value) || 0)}
                              min={0}
                              max={100}
                              step={0.1}
                              className="bg-input border-border text-sm"
                            />
                            <button
                              onClick={() => removeStage(idx)}
                              disabled={stages.length <= 2}
                              className="w-8 h-8 flex items-center justify-center rounded-[10px] text-muted-foreground hover:text-red-400 hover:bg-red-900/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                            >
                              <HiOutlineTrash className="w-4 h-4" />
                            </button>
                          </div>
                          {idx < stages.length - 1 && (
                            <div className="flex justify-center py-1">
                              <HiOutlineArrowDown className="w-4 h-4 text-muted-foreground/50" />
                            </div>
                          )}
                        </div>
                      ))}

                      <Button variant="outline" onClick={addStage} className="w-full mt-2 border-dashed">
                        <HiOutlinePlus className="w-4 h-4 mr-2" />
                        Add Stage
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Analysis Parameters */}
                  <Card className="border-border bg-card">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-semibold flex items-center gap-2">
                        <HiOutlineInformationCircle className="w-4 h-4" style={{ color: 'hsl(142 60% 35%)' }} />
                        Analysis Parameters
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-xs text-muted-foreground">Time Period</Label>
                          <select
                            value={timePeriod}
                            onChange={(e) => setTimePeriod(e.target.value)}
                            className="w-full h-10 rounded-[10px] border border-border bg-input px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                          >
                            {TIME_PERIODS.map(p => <option key={p} value={p}>{p}</option>)}
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs text-muted-foreground">Industry Vertical</Label>
                          <select
                            value={industry}
                            onChange={(e) => setIndustry(e.target.value)}
                            className="w-full h-10 rounded-[10px] border border-border bg-input px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                          >
                            {INDUSTRIES.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                          </select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Analyze CTA */}
                  <Button
                    onClick={analyzeFunnel}
                    disabled={loading}
                    className="w-full h-12 text-base font-semibold rounded-[10px] transition-all duration-200 hover:shadow-lg hover:shadow-green-900/30"
                    style={{ background: 'hsl(142 60% 35%)', color: 'white' }}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <HiOutlineArrowPath className="w-5 h-5 animate-spin" />
                        Analyzing...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <HiOutlineArrowTrendingUp className="w-5 h-5" />
                        Analyze Funnel
                      </span>
                    )}
                  </Button>
                </div>
              )}

              {/* ── DASHBOARD RESULTS VIEW ── */}
              {activeNav === 'dashboard' && view === 'results' && analysisResult && (
                <div className="space-y-6">
                  {/* Health Score Banner */}
                  <HealthScoreBanner
                    score={analysisResult?.funnel_health_score ?? 0}
                    label={analysisResult?.funnel_health_label ?? 'Unknown'}
                  />

                  {/* Executive Summary */}
                  <Card className="border-border bg-card">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-semibold flex items-center gap-2">
                        <HiOutlineLightBulb className="w-4 h-4" style={{ color: 'hsl(142 60% 35%)' }} />
                        Executive Summary
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-foreground/90">
                        {renderMarkdown(analysisResult?.executive_summary ?? '')}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Top Actions + Quick Wins */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="border-border bg-card">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-semibold flex items-center gap-2">
                          <FiTarget className="w-4 h-4" style={{ color: 'hsl(142 60% 35%)' }} />
                          Top Actions
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {safeActions.length === 0 && <p className="text-sm text-muted-foreground">No top actions identified.</p>}
                          {safeActions.map((action, i) => (
                            <div key={i} className="flex gap-3 items-start">
                              <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold" style={{ background: 'hsl(142 60% 35%)', color: 'white' }}>
                                {i + 1}
                              </div>
                              <p className="text-sm leading-relaxed">{action ?? ''}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-border bg-card">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-semibold flex items-center gap-2">
                          <FiZap className="w-4 h-4" style={{ color: 'hsl(80 60% 50%)' }} />
                          Quick Wins
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {safeQuickWins.length === 0 && <p className="text-sm text-muted-foreground">No quick wins identified.</p>}
                          {safeQuickWins.map((win, i) => (
                            <div key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-green-900/30 text-green-300 border border-green-700/40">
                              <HiOutlineBolt className="w-3 h-3" />
                              {win ?? ''}
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Detailed Analysis Tabs */}
                  <Tabs defaultValue="performance" className="space-y-4">
                    <TabsList className="bg-muted w-full justify-start">
                      <TabsTrigger value="performance" className="text-xs">
                        <HiOutlineChartBar className="w-3.5 h-3.5 mr-1.5" />
                        Performance
                      </TabsTrigger>
                      <TabsTrigger value="opportunities" className="text-xs">
                        <HiOutlineLightBulb className="w-3.5 h-3.5 mr-1.5" />
                        Opportunities
                      </TabsTrigger>
                      <TabsTrigger value="experiments" className="text-xs">
                        <HiOutlineBeaker className="w-3.5 h-3.5 mr-1.5" />
                        Experiments
                      </TabsTrigger>
                    </TabsList>

                    {/* Performance */}
                    <TabsContent value="performance" className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <Card className="border-border bg-card">
                          <CardContent className="p-4 text-center">
                            <p className="text-xs text-muted-foreground mb-1">Overall Conversion</p>
                            <p className="text-2xl font-bold tabular-nums" style={{ color: 'hsl(142 70% 40%)' }}>
                              {(analysisResult?.performance_summary?.overall_conversion_rate ?? 0).toFixed(2)}%
                            </p>
                          </CardContent>
                        </Card>
                        <Card className="border-border bg-card">
                          <CardContent className="p-4 text-center">
                            <p className="text-xs text-muted-foreground mb-1">Top of Funnel</p>
                            <p className="text-2xl font-bold text-foreground tabular-nums">
                              {(analysisResult?.performance_summary?.total_top_volume ?? 0).toLocaleString()}
                            </p>
                          </CardContent>
                        </Card>
                        <Card className="border-border bg-card">
                          <CardContent className="p-4 text-center">
                            <p className="text-xs text-muted-foreground mb-1">Bottom of Funnel</p>
                            <p className="text-2xl font-bold text-foreground tabular-nums">
                              {(analysisResult?.performance_summary?.total_bottom_volume ?? 0).toLocaleString()}
                            </p>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Funnel viz */}
                      <Card className="border-border bg-card">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm font-semibold">Funnel Flow</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <FunnelVisualization stages={safeStages} />
                        </CardContent>
                      </Card>

                      {/* Stage table */}
                      <Card className="border-border bg-card overflow-hidden">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm font-semibold">Stage Performance</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                          <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="border-b border-border">
                                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Stage</th>
                                  <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground">Volume</th>
                                  <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground">Conv. Rate</th>
                                  <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground">Drop-off</th>
                                  <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground">Benchmark</th>
                                  <th className="text-center py-3 px-4 text-xs font-medium text-muted-foreground">Status</th>
                                </tr>
                              </thead>
                              <tbody>
                                {safeStages.length === 0 && (
                                  <tr>
                                    <td colSpan={6} className="py-8 text-center text-muted-foreground text-sm">No stage data available.</td>
                                  </tr>
                                )}
                                {safeStages.map((stage, idx) => (
                                  <tr key={idx} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                                    <td className="py-3 px-4 font-medium">{stage?.stage_name ?? 'Unknown'}</td>
                                    <td className="py-3 px-4 text-right tabular-nums">{(stage?.volume ?? 0).toLocaleString()}</td>
                                    <td className="py-3 px-4 text-right tabular-nums">{stage?.conversion_rate ?? 0}%</td>
                                    <td className="py-3 px-4 text-right tabular-nums">
                                      <span className={(stage?.drop_off_percentage ?? 0) > 70 ? 'text-red-400' : (stage?.drop_off_percentage ?? 0) > 40 ? 'text-yellow-400' : 'text-green-400'}>
                                        {stage?.drop_off_percentage ?? 0}%
                                      </span>
                                    </td>
                                    <td className="py-3 px-4 text-right tabular-nums">{stage?.benchmark_rate ?? 0}%</td>
                                    <td className="py-3 px-4 text-center">
                                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getBenchmarkBadge(stage?.benchmark_status ?? '')}`}>
                                        {stage?.benchmark_status ?? 'N/A'}
                                      </span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    {/* Opportunities */}
                    <TabsContent value="opportunities" className="space-y-4">
                      {safeOpportunities.length === 0 && (
                        <Card className="border-border bg-card">
                          <CardContent className="p-8 text-center text-muted-foreground text-sm">
                            No strategic opportunities identified.
                          </CardContent>
                        </Card>
                      )}
                      {safeOpportunities.map((opp, idx) => (
                        <OpportunityCard key={idx} opp={opp} />
                      ))}
                    </TabsContent>

                    {/* Experiments */}
                    <TabsContent value="experiments" className="space-y-4">
                      {safePlaybook.length === 0 && (
                        <Card className="border-border bg-card">
                          <CardContent className="p-8 text-center text-muted-foreground text-sm">
                            No experiments generated.
                          </CardContent>
                        </Card>
                      )}
                      {safePlaybook.map((group, gIdx) => {
                        const isOpen = expandedPlaybook[gIdx] !== undefined ? expandedPlaybook[gIdx] : true
                        const experiments = Array.isArray(group?.experiments) ? group.experiments : []
                        return (
                          <Collapsible
                            key={gIdx}
                            open={isOpen}
                            onOpenChange={(open) => setExpandedPlaybook(prev => ({ ...prev, [gIdx]: open }))}
                          >
                            <Card className="border-border bg-card overflow-hidden">
                              <CollapsibleTrigger className="w-full">
                                <CardHeader className="pb-3 cursor-pointer hover:bg-secondary/20 transition-colors">
                                  <div className="flex items-center justify-between">
                                    <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                      <HiOutlineBeaker className="w-4 h-4" style={{ color: 'hsl(142 60% 35%)' }} />
                                      {group?.stage_name ?? 'Unknown Stage'}
                                      <Badge variant="outline" className="text-xs ml-2">
                                        {experiments.length} experiment{experiments.length !== 1 ? 's' : ''}
                                      </Badge>
                                    </CardTitle>
                                    {isOpen ? <HiOutlineChevronUp className="w-4 h-4 text-muted-foreground" /> : <HiOutlineChevronDown className="w-4 h-4 text-muted-foreground" />}
                                  </div>
                                </CardHeader>
                              </CollapsibleTrigger>
                              <CollapsibleContent>
                                <CardContent className="space-y-3 pt-0">
                                  {experiments.map((exp, eIdx) => (
                                    <ExperimentCard key={eIdx} exp={exp} />
                                  ))}
                                </CardContent>
                              </CollapsibleContent>
                            </Card>
                          </Collapsible>
                        )
                      })}
                    </TabsContent>
                  </Tabs>

                  {/* Actions bar */}
                  <div className="flex flex-wrap gap-3 pt-2 pb-4">
                    {pdfUrl ? (
                      <Button
                        variant="outline"
                        onClick={() => window.open(pdfUrl, '_blank')}
                        className="flex items-center gap-2"
                      >
                        <HiOutlineDocumentArrowDown className="w-4 h-4" />
                        Download Report
                      </Button>
                    ) : (
                      <Button variant="outline" disabled className="flex items-center gap-2 opacity-50 cursor-not-allowed">
                        <HiOutlineDocumentArrowDown className="w-4 h-4" />
                        No PDF Available
                      </Button>
                    )}
                    <Button variant="outline" onClick={startNewAnalysis} className="flex items-center gap-2">
                      <HiOutlineArrowPath className="w-4 h-4" />
                      New Analysis
                    </Button>
                  </div>

                  {/* Error in results */}
                  {error && (
                    <div className="rounded-[10px] border border-red-700/50 bg-red-900/20 p-4 flex items-start gap-3">
                      <HiOutlineExclamationTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm text-red-300">{error}</p>
                        <Button variant="outline" size="sm" className="mt-2" onClick={analyzeFunnel}>
                          <HiOutlineArrowPath className="w-3.5 h-3.5 mr-1.5" />
                          Retry Analysis
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ── No result fallback ── */}
              {activeNav === 'dashboard' && view === 'results' && !analysisResult && (
                <div className="flex items-center justify-center py-20">
                  <Card className="border-border bg-card max-w-md w-full">
                    <CardContent className="p-8 text-center space-y-3">
                      <HiOutlineChartBar className="w-12 h-12 text-muted-foreground mx-auto" />
                      <h3 className="font-semibold text-foreground">No Results</h3>
                      <p className="text-sm text-muted-foreground">Run an analysis to see your funnel report here.</p>
                      <Button variant="outline" onClick={startNewAnalysis} className="mt-2">
                        <HiOutlineArrowRight className="w-4 h-4 mr-2" />
                        Build Your Funnel
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}

            </div>
          </div>
        </main>
      </div>
    </ErrorBoundary>
  )
}
