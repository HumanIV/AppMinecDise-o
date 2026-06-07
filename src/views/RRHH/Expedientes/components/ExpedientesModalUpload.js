import React, { useState } from 'react'
import { CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter, CButton, CFormSelect, CFormLabel, CAlert, CListGroup, CListGroupItem, CBadge } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilCloudUpload, cilFile, cilDescription, cilImage, cilX } from '@coreui/icons'
import { TIPOS_DOCUMENTO } from '../constants/expedientesConstants'

const ExpedientesModalUpload = ({
  visible,
  onClose,
  onUpload,
  expediente,
  empleado,
}) => {
  const [fileUpload, setFileUpload] = useState(null)
  const [tipoDoc, setTipoDoc] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  const handleDragOver = (e) => { e.preventDefault(); setDragOver(true) }
  const handleDragLeave = () => setDragOver(false)
  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    if (e.dataTransfer.files.length > 0) setFileUpload(e.dataTransfer.files[0])
  }
  const handleFileSelect = (e) => setFileUpload(e.target.files[0])

  const handleUpload = async () => {
    if (!fileUpload || !tipoDoc || !expediente) return
    setIsUploading(true)
    await onUpload(expediente.id, {
      nombre: fileUpload.name,
      tipo: tipoDoc,
      tamaño: `${(fileUpload.size / (1024 * 1024)).toFixed(1)} MB`,
    })
    setIsUploading(false)
    setFileUpload(null)
    setTipoDoc('')
    onClose()
  }

  const handleClose = () => {
    setFileUpload(null)
    setTipoDoc('')
    setDragOver(false)
    onClose()
  }

  const iconoPorTipo = (nombre) => {
    const n = nombre.toLowerCase()
    if (n.includes('pdf')) return <CIcon icon={cilDescription} size="lg" className="text-danger" />
    if (n.includes('png') || n.includes('jpg') || n.includes('jpeg'))
      return <CIcon icon={cilImage} size="lg" className="text-success" />
    return <CIcon icon={cilFile} size="lg" className="text-secondary" />
  }

  return (
    <CModal visible={visible} onClose={handleClose} size="lg" className="eco-modal">
      <CModalHeader closeButton>
        <CModalTitle className="fw-bold text-eco d-flex align-items-center">
          <CIcon icon={cilCloudUpload} className="me-2" />
          Subir Documento — {empleado?.nombre || 'Expediente'}
        </CModalTitle>
      </CModalHeader>
      <CModalBody className="px-4">
        {expediente?.documentos && expediente.documentos.length > 0 && (
          <div className="mb-4">
            <CFormLabel className="fw-semibold small">Documentos existentes</CFormLabel>
            <CListGroup>
              {expediente.documentos.map((doc) => (
                <CListGroupItem key={doc.id} className="d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2">
                    {iconoPorTipo(doc.nombre)}
                    <div>
                      <strong className="small">{doc.nombre}</strong>
                      <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                        {doc.tipo} · {doc.fecha} · {doc.tamaño}
                      </div>
                    </div>
                  </div>
                  <CBadge color="success">{doc.tipo}</CBadge>
                </CListGroupItem>
              ))}
            </CListGroup>
          </div>
        )}

        <CFormLabel className="fw-semibold small">Tipo de documento *</CFormLabel>
        <CFormSelect
          value={tipoDoc}
          onChange={(e) => setTipoDoc(e.target.value)}
          className="input-minec mb-3"
        >
          <option value="">Seleccionar tipo</option>
          {TIPOS_DOCUMENTO.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </CFormSelect>

        <CFormLabel className="fw-semibold small">Archivo</CFormLabel>
        <div
          className={`border rounded-3 p-4 text-center ${dragOver ? 'border-success bg-success bg-opacity-10' : ''}`}
          style={{ borderStyle: dragOver ? 'solid' : 'dashed', cursor: 'pointer' }}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => document.getElementById('fileInput').click()}
        >
          <CIcon icon={cilCloudUpload} size="3xl" className="text-muted mb-2" />
          <p className="text-muted mb-1">Arrastra un archivo aquí o haz clic para seleccionar</p>
          <small className="text-muted">PDF, PNG, JPG (máx. 10MB)</small>
          <input
            id="fileInput"
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={handleFileSelect}
            style={{ display: 'none' }}
          />
        </div>

        {fileUpload && (
          <CAlert color="info" className="mt-3 py-2 d-flex align-items-center">
            <CIcon icon={cilFile} className="me-2" />
            <div className="flex-grow-1">
              <strong>{fileUpload.name}</strong>
              <small className="text-muted d-block">{(fileUpload.size / 1024).toFixed(1)} KB</small>
            </div>
            <CButton color="link" className="text-danger p-0" onClick={() => setFileUpload(null)}>
              <CIcon icon={cilX} />
            </CButton>
          </CAlert>
        )}
      </CModalBody>
      <CModalFooter className="border-top-0 pt-0">
        <CButton color="secondary" onClick={handleClose}>Cancelar</CButton>
        <CButton
          color="success"
          onClick={handleUpload}
          disabled={!fileUpload || !tipoDoc || isUploading}
        >
          {isUploading ? 'Subiendo...' : 'Subir Documento'}
        </CButton>
      </CModalFooter>
    </CModal>
  )
}

export default ExpedientesModalUpload
