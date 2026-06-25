'use client'

import { Type, FileText, User, Tag, Calendar, Clock, AlertTriangle } from 'lucide-react'
import { useEditorStore } from '@/store/editor'
import { Section, Divider } from '@/components/ui/section'
import { Toggle } from '@/components/ui/toggle'
import { IconInput, IconTextarea } from '@/components/ui/icon-input'
import { QuickTags } from '@/components/ui/quick-tags'
import { Slider } from '@/components/ui/slider'

const QUICK_TAGS = ['New', 'Tutorial', 'Guide', 'Tips', 'Deep Dive', 'Series']

// 推荐的最大字符数
const TITLE_MAX_CHARS = 60
const SUBTITLE_MAX_CHARS = 120

// 字符计数组件
function CharCount({ current, max, showWarning = false }: { current: number; max: number; showWarning?: boolean }) {
  const isOver = current > max
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: '4px',
        fontSize: '11px',
      }}
    >
      <span style={{ color: isOver ? '#ef4444' : 'var(--color-text-muted)' }}>
        {current}/{max} characters
      </span>
      {showWarning && isOver && (
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#ef4444' }}>
          <AlertTriangle size={12} />
          May overflow
        </span>
      )}
    </div>
  )
}

export function ContentPanel() {
  const {
    content,
    setTitle,
    setSubtitle,
    setAuthor,
    setTag,
    toggleDate,
    setDate,
    toggleReadingTime,
    setReadingTime,
  } = useEditorStore()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {/* Main Text Section */}
      <Section title="Text">
        <div>
          <IconTextarea
            icon={Type}
            label="Title (press Enter for line breaks)"
            value={content.title}
            onChange={setTitle}
            placeholder="My Awesome Post"
            rows={3}
          />
          <CharCount current={content.title.length} max={TITLE_MAX_CHARS} showWarning />
        </div>
        <div>
          <IconTextarea
            icon={FileText}
            label="Subtitle (press Enter for line breaks)"
            value={content.subtitle}
            onChange={setSubtitle}
            placeholder="A brief description..."
            rows={3}
          />
          <CharCount current={content.subtitle.length} max={SUBTITLE_MAX_CHARS} showWarning />
        </div>
      </Section>

      <Divider />

      {/* Meta Information */}
      <Section title="Meta">
        <IconInput
          icon={User}
          label="Author"
          value={content.author}
          onChange={setAuthor}
          placeholder="@username"
        />
        {/* Tag with quick options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <IconInput
            icon={Tag}
            label="Tag / Badge"
            value={content.tag}
            onChange={setTag}
            placeholder="Tutorial, New, etc."
          />
          <QuickTags tags={QUICK_TAGS} onSelect={setTag} />
        </div>
      </Section>

      <Divider />

      {/* Optional Fields */}
      <Section title="Options">
        {/* Date Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: 'var(--color-bg-tertiary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Calendar size={14} style={{ color: 'var(--color-text-muted)' }} />
          </div>
          <div style={{ flex: 1 }}>
            <Toggle label="Show Date" checked={content.showDate} onChange={toggleDate} />
          </div>
        </div>
        {content.showDate && (
          <input
            type="date"
            value={content.date}
            onChange={(e) => setDate(e.target.value)}
            style={{
              marginLeft: '44px',
              width: 'calc(100% - 44px)',
              height: '40px',
              padding: '0 14px',
              backgroundColor: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              fontSize: '13px',
              color: 'var(--color-text-primary)',
              outline: 'none',
            }}
          />
        )}

        {/* Reading Time Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: 'var(--color-bg-tertiary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Clock size={14} style={{ color: 'var(--color-text-muted)' }} />
          </div>
          <div style={{ flex: 1 }}>
            <Toggle
              label="Reading Time"
              checked={content.showReadingTime}
              onChange={toggleReadingTime}
            />
          </div>
        </div>
        {content.showReadingTime && (
          <div style={{ marginLeft: '44px', width: 'calc(100% - 44px)' }}>
            <Slider
              label=""
              value={content.readingTime}
              min={1}
              max={30}
              unit=" min read"
              onChange={setReadingTime}
            />
          </div>
        )}
      </Section>
    </div>
  )
}
