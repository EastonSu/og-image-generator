'use client'

interface QuickTagsProps {
  tags: string[]
  onSelect: (tag: string) => void
  className?: string
}

export function QuickTags({ tags, onSelect, className = '' }: QuickTagsProps) {
  return (
    <div className={className} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onSelect(tag)}
          style={{ 
            padding: '6px 12px',
            borderRadius: '8px',
            fontSize: '11px',
            fontWeight: 500,
            backgroundColor: 'var(--color-bg-hover)',
            color: 'var(--color-text-secondary)',
            transition: 'all 150ms',
            border: 'none',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(204, 120, 92, 0.2)'
            e.currentTarget.style.color = 'var(--color-primary)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-bg-hover)'
            e.currentTarget.style.color = 'var(--color-text-secondary)'
          }}
        >
          {tag}
        </button>
      ))}
    </div>
  )
}

