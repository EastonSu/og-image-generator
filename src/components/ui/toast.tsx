'use client'

import { useEffect, useState } from 'react'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'
import { useToastStore, type Toast, type ToastType } from '@/store/toast'

// 单个 Toast 组件
function ToastItem({ toast, onRemove }: { toast: Toast; onRemove: () => void }) {
  const [isExiting, setIsExiting] = useState(false)

  const handleClose = () => {
    setIsExiting(true)
    setTimeout(onRemove, 200) // 等待动画完成
  }

  const icons: Record<ToastType, React.ReactNode> = {
    success: <CheckCircle size={18} style={{ color: '#22c55e' }} />,
    error: <AlertCircle size={18} style={{ color: '#ef4444' }} />,
    info: <Info size={18} style={{ color: '#cc785c' }} />,
  }

  const borderColors: Record<ToastType, string> = {
    success: 'rgba(34, 197, 94, 0.3)',
    error: 'rgba(239, 68, 68, 0.3)',
    info: 'rgba(204, 120, 92, 0.3)',
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        backgroundColor: 'var(--color-bg-elevated)',
        borderRadius: '10px',
        border: `1px solid ${borderColors[toast.type]}`,
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
        minWidth: '280px',
        maxWidth: '400px',
        animation: isExiting ? 'slideOut 0.2s ease-out forwards' : 'slideIn 0.3s ease-out',
      }}
    >
      {/* 图标 */}
      <div style={{ flexShrink: 0 }}>{icons[toast.type]}</div>

      {/* 消息 */}
      <p
        style={{
          flex: 1,
          fontSize: '14px',
          color: 'var(--color-text-primary)',
          margin: 0,
          lineHeight: 1.4,
        }}
      >
        {toast.message}
      </p>

      {/* 关闭按钮 */}
      <button
        onClick={handleClose}
        style={{
          flexShrink: 0,
          padding: '4px',
          backgroundColor: 'transparent',
          border: 'none',
          borderRadius: '4px',
          color: 'var(--color-text-muted)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'color 0.2s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = 'var(--color-text-primary)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = 'var(--color-text-muted)'
        }}
      >
        <X size={16} />
      </button>
    </div>
  )
}

// Toast 容器
export function ToastContainer() {
  const { toasts, removeToast } = useToastStore()

  if (toasts.length === 0) return null

  return (
    <>
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideOut {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(100%);
          }
        }
      `}</style>
      <div
        style={{
          position: 'fixed',
          top: '16px',
          right: '16px',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onRemove={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </>
  )
}
