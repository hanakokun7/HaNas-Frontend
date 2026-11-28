import React, { useCallback, useEffect, useState } from 'react'
import { useTranslation } from '../context/I18nContext'
import api from '../utils/api'
import './TrashModal.css'

function TrashModal({ onClose, onChanged }) {
  const { t, language } = useTranslation()
  const [items, setItems] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [isBusy, setIsBusy] = useState(false)

  const loadTrash = useCallback(async () => {
    setIsLoading(true)
    setError('')
    try {
      const entries = await api.getTrash()
      const details = await Promise.all(entries.map((entry) => api.getTrashInfo(entry.nid)))
      setItems(details.sort((a, b) => new Date(b.deleted_at) - new Date(a.deleted_at)))
      setSelectedId((current) => details.some((item) => item.id === current) ? current : null)
    } catch (err) {
      setError(err.response?.data?.message || t('trash_load_failed'))
    } finally {
      setIsLoading(false)
    }
  }, [t])

  useEffect(() => {
    loadTrash()
  }, [loadTrash])

  const handleRestore = async () => {
    if (!selectedId) return
    setIsBusy(true)
    try {
      await api.restoreTrash(selectedId)
      await loadTrash()
      onChanged()
    } catch (err) {
      setError(err.response?.data?.message || t('trash_restore_failed'))
    } finally {
      setIsBusy(false)
    }
  }

  const handlePermanentDelete = async () => {
    const selectedItem = items.find((item) => item.id === selectedId)
    if (!selectedItem || !window.confirm(t('trash_delete_confirm', { name: selectedItem.name }))) return
    setIsBusy(true)
    try {
      await api.deleteNodePermanently(selectedId)
      await loadTrash()
    } catch (err) {
      setError(err.response?.data?.message || t('trash_delete_failed'))
    } finally {
      setIsBusy(false)
    }
  }

  const formatDeletedAt = (value) => {
    if (!value) return ''
    return new Intl.DateTimeFormat(language, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(value))
  }

  const formatFileSize = (bytes = 0) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`
  }

  return (
    <div className="modal-overlay trash-overlay" onClick={onClose}>
      <section
        className="trash-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="trash-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="trash-modal-header">
          <div>
            <h3 id="trash-modal-title">{t('trash')}</h3>
            <p>{t('trash_description')}</p>
          </div>
          <button className="trash-close-button" onClick={onClose} aria-label={t('close')}>
            ×
          </button>
        </header>

        {error && <p className="trash-error" role="alert">{error}</p>}

        <div className="trash-list" aria-busy={isLoading}>
          {isLoading ? (
            <div className="trash-state">
              <div className="spinner" />
              <p>{t('loading')}</p>
            </div>
          ) : error && items.length === 0 ? (
            <div className="trash-state">
              <button className="modal-button" onClick={loadTrash}>{t('retry')}</button>
            </div>
          ) : items.length === 0 ? (
            <div className="trash-state">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-3.5l-1-1zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7z" />
              </svg>
              <p>{t('trash_empty')}</p>
            </div>
          ) : (
            items.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`trash-item ${selectedId === item.id ? 'selected' : ''}`}
                onClick={() => setSelectedId(item.id)}
                aria-pressed={selectedId === item.id}
              >
                <span className={`trash-item-icon ${item.is_dir ? 'folder' : ''}`}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    {item.is_dir ? (
                      <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
                    ) : (
                      <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm0 2.5L17.5 8H14V4.5zM18 20H6V4h6v6h6v10z" />
                    )}
                  </svg>
                </span>
                <span className="trash-item-details">
                  <span className="trash-item-name">{item.name}</span>
                  <span className="trash-item-meta">
                    {formatFileSize(item.size ?? 0)} · {item.path} · {formatDeletedAt(item.deleted_at)}
                  </span>
                </span>
              </button>
            ))
          )}
        </div>

        <footer className="trash-modal-actions">
          <button className="modal-button" onClick={onClose} disabled={isBusy}>
            {t('close')}
          </button>
          <button
            className="modal-button"
            onClick={handleRestore}
            disabled={!selectedId || isBusy || isLoading}
          >
            {t('trash_restore')}
          </button>
          <button
            className="modal-button danger"
            onClick={handlePermanentDelete}
            disabled={!selectedId || isBusy || isLoading}
          >
            {isBusy ? t('loading') : t('trash_delete_permanently')}
          </button>
        </footer>
      </section>
    </div>
  )
}

export default TrashModal
