'use client'

import { useMemo, useState } from 'react'
import {
  AudioLines,
  BarChart3,
  Bot,
  BrainCircuit,
  CalendarClock,
  ClipboardList,
  Command,
  Layers,
  Link2,
  ListChecks,
  MessagesSquare,
  Network,
  NotebookPen,
  PanelsTopLeft,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react'

const heroStats = [
  {
    title: 'Ambient awareness',
    description: 'Glass captures screen, audio, and app context invisibly to enrich every note and task.',
  },
  {
    title: 'Second brain graph',
    description: 'AI builds a living knowledge network with backlinks, tags, and reliable citations.',
  },
  {
    title: 'Adaptive automations',
    description: 'Sana-caliber assistants orchestrate meetings, notes, and project momentum automatically.',
  },
]

const painPoints = [
  {
    title: 'Fragmented workflows',
    description: 'Teams juggle separate tools for notes, tasks, meetings, and context, creating gaps and manual busywork.',
  },
  {
    title: 'Lost meeting insights',
    description: 'Action items and decisions evaporate without real-time transcription, summarization, and routing.',
  },
  {
    title: 'Shallow assistants',
    description: 'Most AI helpers lack persistent memory or trustworthy context, leading to generic, low-impact suggestions.',
  },
]

const goals = [
  'Preserve Sana AI meeting intelligence and give it new surfaces inside daily work.',
  'Blend Glass real-time context capture with privacy-first controls and user consent.',
  'Design a WYSIWYG second brain that makes linking, retrieval, and task creation effortless.',
  'Deliver task and project orchestration that feels proactive, not reactive.',
]

const featureGroups = [
  {
    id: 'sana',
    label: 'Sana Intelligence',
    gradient: 'from-sky-500/70 via-indigo-500/70 to-purple-500/60',
    description:
      'Preserve Sana’s ML backbone with verified citations, live meeting transcription, and configurable assistants for every team.',
    features: [
      {
        title: 'Meeting mastery',
        description:
          'Real-time diarized transcription, speaker analytics, and instant summaries funnel directly into daily notes.',
        icon: AudioLines,
      },
      {
        title: 'Knowledge cards',
        description:
          'Trustable Sana cards surface source links, highlights, and AI follow-ups with one-click sharing across the workspace.',
        icon: PanelsTopLeft,
      },
      {
        title: 'Multi-LLM routing',
        description:
          'Switch between OpenAI, Gemini, Claude, or local models per workspace to balance cost, privacy, and speed.',
        icon: Command,
      },
    ],
  },
  {
    id: 'glass',
    label: 'Glass Context',
    gradient: 'from-emerald-500/70 via-teal-500/70 to-sky-500/60',
    description:
      'Invisible desktop capture keeps Abomination aware of the screen, apps, and meetings to propose tasks, links, and reminders.',
    features: [
      {
        title: 'Ambient capture',
        description:
          'Glass records screen regions, clipboard events, and window focus to enrich notes with live references.',
        icon: Layers,
      },
      {
        title: 'Proactive suggestions',
        description:
          'AI injects inline insights, draft replies, and task stubs exactly where the user is typing.',
        icon: Sparkles,
      },
      {
        title: 'Privacy guardrails',
        description:
          'Local encryption, capture schedules, and redaction controls give enterprises full command of their data.',
        icon: ShieldCheck,
      },
    ],
  },
  {
    id: 'notes',
    label: 'Daily Notes',
    gradient: 'from-rose-500/70 via-orange-500/70 to-amber-500/60',
    description:
      'A polished WYSIWYG canvas for capturing the day, embedding media, tagging work, and orchestrating follow-ups.',
    features: [
      {
        title: 'Rich editor',
        description:
          'Support for formatting, callouts, media, code, and AI blocks keeps the journal expressive and structured.',
        icon: NotebookPen,
      },
      {
        title: 'Contextual sidebar',
        description:
          'Summaries, links, and task creation live in a right rail that understands the note’s intent.',
        icon: Search,
      },
      {
        title: 'Temporal navigation',
        description:
          'Timeline scrubbing across weeks with auto-linked meetings and tasks ensures no day falls through the cracks.',
        icon: CalendarClock,
      },
    ],
  },
  {
    id: 'secondBrain',
    label: 'Second Brain',
    gradient: 'from-fuchsia-500/70 via-blue-500/70 to-cyan-500/60',
    description:
      'Linked knowledge with graph views, backlinks, and AI-suggested relationships to grow institutional memory.',
    features: [
      {
        title: 'Graph intelligence',
        description:
          'Visualize connected ideas, people, and decisions with filters for date, tag, and project.',
        icon: Network,
      },
      {
        title: 'Smart tagging',
        description:
          'Hybrid manual and AI tagging builds taxonomies that stay relevant over time.',
        icon: Link2,
      },
      {
        title: 'Contextual recall',
        description:
          'Search across audio, screen, and text context with filters and dynamic relevance scoring.',
        icon: BrainCircuit,
      },
    ],
  },
  {
    id: 'tasks',
    label: 'Tasks & Projects',
    gradient: 'from-indigo-500/70 via-sky-500/70 to-emerald-500/60',
    description:
      'Task capture everywhere, Kanban and timeline views, and AI signals that keep projects on track.',
    features: [
      {
        title: 'Flexible creation',
        description:
          'Create tasks from notes, meetings, chat, or the command bar with automatic metadata.',
        icon: ListChecks,
      },
      {
        title: 'Kanban & timelines',
        description:
          'Switch between board, list, and milestone timelines with inline editing and bulk operations.',
        icon: Workflow,
      },
      {
        title: 'Insightful alerts',
        description:
          'AI spots blockers, predicts slippage, and nudges owners with context-aware suggestions.',
        icon: BarChart3,
      },
    ],
  },
  {
    id: 'assistant',
    label: 'Assistant & Meetings',
    gradient: 'from-purple-500/70 via-indigo-500/70 to-slate-500/60',
    description:
      'A persistent, conversational copilot that bridges chat, meetings, and the second brain for instant answers.',
    features: [
      {
        title: 'Persistent copilot',
        description:
          'A docked assistant surfaces proactive nudges, briefs, and voice commands across the workspace.',
        icon: Bot,
      },
      {
        title: 'Meeting hub',
        description:
          'Live transcript, highlights, and automatic task routing keep teams aligned mid-call.',
        icon: MessagesSquare,
      },
      {
        title: 'Action sync',
        description:
          'Summary, notes, and assigned tasks synchronize to projects within seconds after each meeting.',
        icon: ClipboardList,
      },
    ],
  },
]

const workbenchHighlights = [
  {
    title: 'Daily note canvas',
    description: 'Capture ideas with slash commands, inline AI, and drag-in media. Version history safeguards evolving thoughts.',
  },
  {
    title: 'Context lane',
    description: 'Glass feeds screen captures and transcripts into a digest, ready to convert into tasks or knowledge cards.',
  },
  {
    title: 'Task runway',
    description: 'Pinned tasks, due dates, and AI-prioritized focus slots keep execution tethered to captured context.',
  },
]

const flows = [
  {
    title: 'Daily Note Creation',
    blurb: 'Author and enrich a daily log with AI-suggested links and tasks in minutes.',
    steps: [
      'Open dashboard to auto-generate a fresh daily note seeded with meetings and context.',
      'Write or paste content while the AI sidebar proposes links, summaries, and follow-up tasks.',
      'Publish the note to the second brain graph and assign surfaced tasks to teammates.',
    ],
  },
  {
    title: 'Meeting Capture to Action',
    blurb: 'Transform every meeting into clear outcomes without manual transcription.',
    steps: [
      'Glass records audio, screen, and agenda artifacts as the meeting starts.',
      'Sana intelligence produces live summaries, questions, and action items inside the meeting hub.',
      'Tasks and highlights sync to the related project workspace and daily notes automatically.',
    ],
  },
  {
    title: 'Project Orchestration',
    blurb: 'Manage milestones, dependencies, and reporting from one interconnected view.',
    steps: [
      'Collect tasks from notes, assistant prompts, and integrations into shared boards.',
      'Use AI insights to highlight risk areas, workload imbalance, and dependency conflicts.',
      'Generate stakeholder-ready reports with contextual links and knowledge cards attached.',
    ],
  },
]

const successMetrics = [
  {
    label: 'Adoption velocity',
    description: 'Track weekly active note authors and percentage of notes with AI-enriched context.',
  },
  {
    label: 'Automation impact',
    description: 'Measure how many AI-suggested tasks and links are accepted versus manually created.',
  },
  {
    label: 'Workflow consolidation',
    description: 'Monitor reduction in external tool usage and average task completion time.',
  },
  {
    label: 'Enterprise trust',
    description: 'Capture opt-in rates for Glass capture, privacy audit passes, and integration depth.',
  },
]

const privacyPrinciples = [
  'Local-first processing with configurable upload scopes and retention windows.',
  'Per-integration permissions with audit trails and automated compliance exports.',
  'Redaction, masking, and safe mode capture settings controlled by each user and workspace admin.',
]

const SectionTitle = ({ title, eyebrow, description }: { title: string; eyebrow?: string; description?: string }) => (
  <div className="max-w-3xl">
    {eyebrow && (
      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-300/70">
        {eyebrow}
      </span>
    )}
    <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-base text-slate-300">
        {description}
      </p>
    )}
  </div>
)

const AbominationPage = () => {
  const [activeFeature, setActiveFeature] = useState(featureGroups[0].id)

  const activeGroup = useMemo(
    () => featureGroups.find(group => group.id === activeFeature) ?? featureGroups[0],
    [activeFeature],
  )

  return (
    <div className="min-h-screen w-full bg-[#05060B] text-slate-100">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.28),_rgba(2,6,23,0.9))]" />
        <div className="absolute -left-40 top-20 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-20 px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
          <section className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col justify-center space-y-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium tracking-[0.3em] uppercase text-slate-200/80 backdrop-blur">
                  <Sparkles className="h-3 w-3" />
                  Next-generation productivity OS
                </span>
                <h1 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                  Abomination
                </h1>
                <p className="mt-6 max-w-xl text-lg text-slate-300">
                  An AI-native command center blending Sana intelligence with Glass ambient context. Capture every moment,
                  grow an interconnected second brain, and let tasks organize themselves.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {heroStats.map(stat => (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:border-white/30 hover:bg-white/10"
                  >
                    <h3 className="text-sm font-semibold text-white/90">{stat.title}</h3>
                    <p className="mt-3 text-sm text-slate-300/90">{stat.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-16 top-16 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl" />
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-emerald-500/20 blur-3xl" />

              <div className="relative flex flex-col gap-6">
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6 shadow-lg shadow-blue-900/30">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-300/70">
                    <span>Daily note · Jan 24</span>
                    <span>Auto-sync</span>
                  </div>
                  <div className="mt-4 space-y-3 text-sm text-slate-100/90">
                    <p>
                      Glass captured <span className="rounded bg-white/10 px-1.5 py-0.5 text-white">Mon AM standup</span> and pulled
                      4 action items. Sana summarized key risks around timeline drift.
                    </p>
                    <div className="rounded-2xl border border-slate-200/10 bg-slate-900/60 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">AI sidebar</p>
                      <ul className="mt-3 space-y-2 text-sm text-slate-200">
                        <li className="flex items-start gap-2">
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 text-sky-300" />
                          Draft async recap email for product squad.
                        </li>
                        <li className="flex items-start gap-2">
                          <ListChecks className="mt-0.5 h-3.5 w-3.5 text-emerald-300" />
                          Promote blocker on onboarding flow to P1 project.
                        </li>
                        <li className="flex items-start gap-2">
                          <Link2 className="mt-0.5 h-3.5 w-3.5 text-violet-300" />
                          Link note to “Retention North Star” knowledge graph.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                    <h3 className="text-sm font-semibold text-white/90">Meeting pulse</h3>
                    <p className="mt-3 text-xs text-slate-300/80">
                      Live summary updated 18 seconds ago · 6 attendees
                    </p>
                    <div className="mt-4 space-y-3 text-sm text-slate-200/90">
                      <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-3">
                        <p className="text-xs uppercase tracking-wide text-blue-200/80">Key outcomes</p>
                        <p className="mt-2 text-sm text-blue-50/90">
                          Greenlight v2 onboarding with beta in 2 weeks. Align marketing launch assets with product timeline.
                        </p>
                      </div>
                      <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-3">
                        <p className="text-xs uppercase tracking-wide text-emerald-200/80">Action queue</p>
                        <ul className="mt-2 space-y-2">
                          <li className="flex items-start gap-2">
                            <ClipboardList className="mt-0.5 h-3.5 w-3.5 text-emerald-200" />
                            Assign QA dry run to Priya · due Thu
                          </li>
                          <li className="flex items-start gap-2">
                            <MessagesSquare className="mt-0.5 h-3.5 w-3.5 text-emerald-200" />
                            Prep stakeholder brief for revenue leadership
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <h3 className="text-sm font-semibold text-white/90">Project signals</h3>
                    <div className="mt-4 space-y-4 text-sm text-slate-200/90">
                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3">
                        <div>
                          <p className="text-xs uppercase tracking-wide text-slate-400/80">Health</p>
                          <p className="text-sm text-white/90">Momentum trending positive</p>
                        </div>
                        <BarChart3 className="h-5 w-5 text-sky-300" />
                      </div>
                      <div className="rounded-xl border border-white/10 bg-slate-900/70 p-4">
                        <p className="text-xs uppercase tracking-wide text-slate-400/80">Dependencies</p>
                        <p className="mt-2 text-sm text-slate-200">
                          Backend migration slipping 2 days · AI recommends shifting analytics QA to parallel stream.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-12">
            <SectionTitle
              eyebrow="Problem space"
              title="Why Abomination exists"
              description="Abomination unifies scattered knowledge and automates the boring glue work that slows teams down."
            />

            <div className="grid gap-6 md:grid-cols-3">
              {painPoints.map(point => (
                <div key={point.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-lg font-semibold text-white/90">{point.title}</h3>
                  <p className="mt-3 text-sm text-slate-300">{point.description}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-white/10 via-white/5 to-transparent p-8">
              <h3 className="text-lg font-semibold text-white/90">Guiding objectives</h3>
              <ul className="mt-4 grid gap-3 text-sm text-slate-200 md:grid-cols-2">
                {goals.map(goal => (
                  <li key={goal} className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 text-sky-300" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="space-y-10">
            <SectionTitle
              eyebrow="Integrated system"
              title="Six pillars fused into one AI-native workspace"
              description="Switch between Sana intelligence, Glass capture, notes, knowledge, tasks, and meetings without leaving the same canvas."
            />

            <div className="flex flex-wrap gap-3">
              {featureGroups.map(group => (
                <button
                  key={group.id}
                  onClick={() => setActiveFeature(group.id)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition
                    ${activeFeature === group.id
                      ? 'border-white/30 bg-white/10 text-white'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white'}
                  `}
                >
                  {group.label}
                </button>
              ))}
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8">
              <div className={`rounded-2xl border border-white/10 bg-gradient-to-r ${activeGroup.gradient} p-6 shadow-inner`}>
                <p className="text-sm font-medium uppercase tracking-[0.35em] text-white/80">{activeGroup.label}</p>
                <p className="mt-3 max-w-3xl text-base text-slate-100/90">{activeGroup.description}</p>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {activeGroup.features.map(feature => (
                  <div key={feature.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <feature.icon className="h-5 w-5 text-sky-300" />
                    <h3 className="mt-4 text-lg font-semibold text-white/90">{feature.title}</h3>
                    <p className="mt-3 text-sm text-slate-300">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-10">
            <SectionTitle
              eyebrow="Daily operations"
              title="A command surface purpose-built for flow"
              description="The Abomination workbench keeps notes, automations, and planning stitched together with intelligent context."
            />

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                    <p className="text-xs uppercase tracking-wide text-slate-300/80">Slash menu</p>
                    <p className="mt-3 text-sm text-slate-100/90">
                      Type “/task Launch beta QA” to spawn tasks with owners and due dates instantly.
                    </p>
                    <div className="mt-4 rounded-xl border border-white/10 bg-slate-950/70 p-4 text-xs text-slate-300">
                      <p className="font-semibold text-white/80">History</p>
                      <p className="mt-2">Version 12 saved · AI suggested rewrite for clarity.</p>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                    <p className="text-xs uppercase tracking-wide text-slate-300/80">Inline intelligence</p>
                    <p className="mt-3 text-sm text-slate-100/90">
                      Highlight text to trigger summaries, expansions, or citations from linked knowledge cards.
                    </p>
                    <div className="mt-4 space-y-2 text-xs text-slate-300">
                      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                        <span>Summarize paragraph</span>
                        <Sparkles className="h-4 w-4 text-sky-300" />
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                        <span>Link to retention strategy</span>
                        <Link2 className="h-4 w-4 text-violet-300" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                  <p className="text-xs uppercase tracking-wide text-slate-300/80">Timeline</p>
                  <div className="mt-4 grid gap-3 text-sm text-slate-200 sm:grid-cols-3">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs text-slate-300/80">Morning</p>
                      <p className="mt-2">Sprint review · 09:30</p>
                      <p className="mt-1 text-xs text-slate-400">Glass auto-joins</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs text-slate-300/80">Midday</p>
                      <p className="mt-2">Deep work focus block</p>
                      <p className="mt-1 text-xs text-emerald-300">AI defers pings</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs text-slate-300/80">Afternoon</p>
                      <p className="mt-2">Customer sync & recap</p>
                      <p className="mt-1 text-xs text-slate-400">Summary ready at 16:45</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                {workbenchHighlights.map(highlight => (
                  <div key={highlight.title} className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
                    <h3 className="text-lg font-semibold text-white/90">{highlight.title}</h3>
                    <p className="mt-3 text-sm text-slate-300">{highlight.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-10">
            <SectionTitle
              eyebrow="Knowledge intelligence"
              title="Grow a living, searchable second brain"
              description="Visualize relationships, query across modalities, and let AI strengthen the network over time."
            />

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                    <p className="text-xs uppercase tracking-wide text-slate-300/80">Graph view</p>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {Array.from({ length: 9 }).map((_, index) => (
                        <div
                          key={index}
                          className="relative h-20 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950"
                        >
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="rounded-full bg-white/10 px-2 py-1 text-xs text-slate-200">Node {index + 1}</span>
                          </div>
                          <div className="absolute -right-1 -bottom-1 h-6 w-6 rounded-full border border-white/20 bg-white/10" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                    <p className="text-xs uppercase tracking-wide text-slate-300/80">Filters</p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-200">
                      <li className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                        <span>Last 7 days</span>
                        <CalendarClock className="h-4 w-4 text-sky-300" />
                      </li>
                      <li className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                        <span>Project · Apollo</span>
                        <Workflow className="h-4 w-4 text-emerald-300" />
                      </li>
                      <li className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                        <span>Tag · GTM</span>
                        <Layers className="h-4 w-4 text-violet-300" />
                      </li>
                    </ul>
                    <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
                      <p className="font-semibold text-white/80">Suggested links</p>
                      <p className="mt-2">Connect “Launch GTM Brief” ↔ “Retention North Star” (confidence 92%).</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-semibold text-white/90">Contextual recall</h3>
                  <p className="mt-3 text-sm text-slate-300">
                    Ask natural language questions and get answers citing the exact meeting moments, screen captures, and notes that
                    informed them.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-semibold text-white/90">Knowledge governance</h3>
                  <p className="mt-3 text-sm text-slate-300">
                    Admin controls manage retention policies, workspace visibility, and compliance exports without slowing teams
                    down.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-10">
            <SectionTitle
              eyebrow="Core flows"
              title="From capture to action in three repeatable loops"
              description="Every loop is infused with contextual AI, Glass automations, and project orchestration."
            />

            <div className="grid gap-6 lg:grid-cols-3">
              {flows.map(flow => (
                <div key={flow.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-lg font-semibold text-white/90">{flow.title}</h3>
                  <p className="mt-3 text-sm text-slate-300">{flow.blurb}</p>
                  <ol className="mt-4 space-y-3 text-sm text-slate-300">
                    {flow.steps.map((step, index) => (
                      <li key={step} className="flex gap-3">
                        <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white/70">
                          {index + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-10">
            <SectionTitle
              eyebrow="Impact and trust"
              title="Measuring success and safeguarding data"
              description="Performance, adoption, and trust are built into the roadmap from day one."
            />

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-semibold text-white/90">Success metrics</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  {successMetrics.map(metric => (
                    <li key={metric.label} className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
                      <p className="text-sm font-semibold text-white/80">{metric.label}</p>
                      <p className="mt-2 text-sm text-slate-300">{metric.description}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
                <h3 className="text-lg font-semibold text-white/90">Privacy principles</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  {privacyPrinciples.map(principle => (
                    <li key={principle} className="flex items-start gap-3">
                      <ShieldCheck className="mt-0.5 h-4 w-4 text-emerald-300" />
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-slate-200">
                  <p className="font-semibold text-white/80">Deployment flexibility</p>
                  <p className="mt-2">
                    Hybrid infrastructure supports air-gapped local deployments, multi-tenant cloud, and customer-managed LLM
                    credentials.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 p-10 text-center shadow-2xl shadow-indigo-900/50">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80">Roadmap ready</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              Phase-based delivery with enterprise guardrails from day one
            </h2>
            <p className="mt-5 text-base text-slate-300">
              Phase 1 focuses on Glass + Sana parity, followed by daily notes, second brain intelligence, projects, and enterprise
              integrations. Abomination is designed to scale with teams that demand reliable AI.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/20">
                Explore technical architecture
              </button>
              <button className="rounded-full border border-transparent bg-sky-500/80 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400/90">
                Start pilot planning
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default AbominationPage
