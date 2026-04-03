'use client'

import { useMemo, useState, type ChangeEvent } from 'react'
import { parsePjeJsonContent } from '@/modules/pje-import/data/parse-pje-json'
import { PjeImportPreviewTable } from '@/modules/pje-import/components/pje-import-preview-table'
import type { PjeImportPreview } from '@/modules/pje-import/types'

export function PjeImportWorkspace() {
  const [preview, setPreview] = useState<PjeImportPreview | null>(null)
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')
  const [infoMessage, setInfoMessage] = useState('')

  const metrics = useMemo(() => {
    if (!preview) {
      return {
        totalProcessos: '0',
        totalComCliente: '0',
        totalComValor: '0',
      }
    }

    return {
      totalProcessos: String(preview.totalProcessos),
      totalComCliente: String(preview.totalComClienteSugerido),
      totalComValor: String(preview.totalComValor),
    }
  }, [preview])

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    if (!file) return

    setError('')
    setInfoMessage('')
    setFileName(file.name)

    try {
      const content = await file.text()
      const parsedPreview = parsePjeJsonContent(content)
      setPreview(parsedPreview)
    } catch (caughtError) {
      setPreview(null)
      setError(caughtError instanceof Error ? caughtError.message : 'Erro ao ler arquivo.')
    }
  }

  const handleConfirm = () => {
    setInfoMessage('A fundação da importação já está pronta. O próximo passo será gravar essa prévia no banco de forma assistida.')
  }

  return (
    <>
      <div className="metric-grid" style={{ marginTop: 0 }}>
        <div className="metric-card">
          <p className="metric-label">Processos lidos</p>
          <p className="metric-value">{metrics.totalProcessos}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Com cliente sugerido</p>
          <p className="metric-value">{metrics.totalComCliente}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Com valor identificado</p>
          <p className="metric-value">{metrics.totalComValor}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Modo atual</p>
          <p className="metric-value">Prévia</p>
        </div>
      </div>

      <div className="page-card">
        <div className="page-header">
          <div>
            <h2>Importar arquivo normalizado do PJe</h2>
            <p className="muted-text">
              Nesta primeira versão, você envia o arquivo `processos_normalizados.json` gerado pelo extrator que roda na VPS.
            </p>
          </div>
        </div>

        <div className="placeholder-list">
          <label className="upload-box">
            <strong>Selecionar arquivo JSON do extrator</strong>
            <span className="muted-text" style={{ marginTop: 8 }}>
              Escolha o arquivo normalizado gerado pelo script de extração PJe.
            </span>
            <input type="file" accept="application/json,.json" onChange={handleFileChange} style={{ marginTop: 16 }} />
          </label>

          <div className="placeholder-item">
            <strong>Arquivo atual:</strong> {fileName || 'Nenhum arquivo selecionado'}
          </div>

          <div className="placeholder-item">
            <strong>Fluxo recomendado:</strong> primeiro extrai na VPS, depois revisa aqui, depois confirma a importação.
          </div>
        </div>

        {error ? <p style={{ color: 'var(--danger)', marginTop: 18 }}>{error}</p> : null}
        {infoMessage ? <p style={{ color: 'var(--success)', marginTop: 18 }}>{infoMessage}</p> : null}

        <div className="action-row" style={{ justifyContent: 'flex-start' }}>
          <button className="primary-button" onClick={handleConfirm} disabled={!preview}>
            Confirmar importação
          </button>
        </div>
      </div>

      <PjeImportPreviewTable itens={preview?.itens || []} />
    </>
  )
}
