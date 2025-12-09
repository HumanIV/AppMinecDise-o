// views/expedientes/VerExpediente.js
import React, { useState } from 'react'
import { useParams } from 'react-router-dom'

import {
  CCard,
  CCardBody,
  CCardHeader,
  CRow,
  CCol,
  CButton,
  CAvatar,
  CListGroup,
  CListGroupItem,
  CBadge,
} from '@coreui/react'

import { cilFile, cilImage, cilCloudDownload, cilHistory } from '@coreui/icons'
import CIcon from '@coreui/icons-react'

const VerExpediente = () => {
  const { id } = useParams()

  const [expedientes] = useState([
    {
      id: 1,
      nombre: 'Carlos Ménddez',
      cargo: 'Analista Administrativo',
      departamento: 'RRHH',
      estadoExp: 'Completo',
      documentos: [
        { 
          id: 1,
          nombre: 'Contrato Laboral.pdf', 
          fecha: '2022-01-02', 
          tipo: 'PDF', 
          url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' 
        },
        { 
          id: 2,
          nombre: 'Copia de cédula.jpg', 
          fecha: '2022-01-02', 
          tipo: 'Imagen', 
          url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop' 
        },
        { 
          id: 3,
          nombre: 'Diploma Universitario.pdf', 
          fecha: '2022-01-03', 
          tipo: 'PDF', 
          url: 'https://www.africau.edu/images/default/sample.pdf' 
        },
      ],
      foto: 'https://i.pravatar.cc/150?img=1',
      historial: ['Ingreso al sistema 2022', 'Actualización de documentos 2023'],
    },
    {
      id: 2,
      nombre: 'Lorena Ruiz',
      cargo: 'Asistente de Dirección',
      departamento: 'Administración',
      estadoExp: 'Incompleto',
      documentos: [
        { 
          id: 4,
          nombre: 'Contrato Laboral.pdf', 
          fecha: '2021-07-10', 
          tipo: 'PDF', 
          url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' 
        },
        { 
          id: 5,
          nombre: 'Foto Carnet.jpg', 
          fecha: '2021-07-11', 
          tipo: 'Imagen', 
          url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w-400&h=300&fit=crop' 
        },
      ],
      foto: 'https://i.pravatar.cc/150?img=3',
      historial: ['Creación de expediente 2021'],
    },
    {
      id: 3,
      nombre: 'José García',
      cargo: 'Supervisor Logístico',
      departamento: 'Operaciones',
      estadoExp: 'En revisión',
      documentos: [
        { 
          id: 6,
          nombre: 'Currículum Vitae.pdf', 
          fecha: '2023-01-15', 
          tipo: 'PDF', 
          url: 'https://www.africau.edu/images/default/sample.pdf' 
        },
      ],
      foto: 'https://i.pravatar.cc/150?img=5',
      historial: ['Expediente en revisión por dirección'],
    },
  ])

  const expediente = expedientes.find((exp) => exp.id === Number(id))
  const [selectedDocument, setSelectedDocument] = useState(null)

  // Función para determinar el tipo de documento
  const getDocumentType = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase()
    const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp']
    const pdfExtensions = ['pdf']
    
    if (imageExtensions.includes(extension)) return 'Imagen'
    if (pdfExtensions.includes(extension)) return 'PDF'
    return 'Documento'
  }

  // Función para manejar la visualización de documentos
  const renderDocumentViewer = () => {
    if (!selectedDocument) {
      return (
        <div className="text-center d-flex flex-column align-items-center justify-content-center" style={{ height: '400px' }}>
          <CIcon icon={cilFile} size="xxl" className="text-medium-emphasis mb-3" />
          <h5 className="text-medium-emphasis">No hay documento seleccionado</h5>
          <p className="text-medium-emphasis">Seleccione un documento de la lista para ver su contenido</p>
        </div>
      )
    }

    const documentType = getDocumentType(selectedDocument.nombre)

    try {
      if (documentType === 'PDF') {
        return (
          <div style={{ position: 'relative', width: '100%', height: '70vh' }}>
            <iframe
              src={`${selectedDocument.url}#view=fitH`}
              title={`Vista previa de ${selectedDocument.nombre}`}
              style={{ 
                width: '100%', 
                height: '100%', 
                border: 'none',
                borderRadius: '8px',
              }}
              onError={(e) => {
                console.error('Error al cargar el PDF:', e)
                e.target.style.display = 'none'
                const errorDiv = document.createElement('div')
                errorDiv.innerHTML = `
                  <div style="padding: 20px; text-align: center;">
                    <h4>No se pudo cargar el documento</h4>
                    <p>El documento podría estar temporalmente no disponible</p>
                    <button onclick="window.open('${selectedDocument.url}', '_blank')" 
                            class="btn btn-primary">
                      Intentar descargar
                    </button>
                  </div>
                `
                e.target.parentNode.appendChild(errorDiv)
              }}
            />
          </div>
        )
      } else if (documentType === 'Imagen') {
        return (
          <div className="d-flex justify-content-center align-items-center" style={{ height: '70vh' }}>
            <img
              src={selectedDocument.url}
              alt={`Vista previa de ${selectedDocument.nombre}`}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain',
                borderRadius: '8px',
              }}
              onError={(e) => {
                console.error('Error al cargar la imagen:', e)
                e.target.style.display = 'none'
                const errorDiv = document.createElement('div')
                errorDiv.innerHTML = `
                  <div style="padding: 20px; text-align: center;">
                    <h4>No se pudo cargar la imagen</h4>
                    <p>La imagen podría estar temporalmente no disponible</p>
                  </div>
                `
                e.target.parentNode.appendChild(errorDiv)
              }}
            />
          </div>
        )
      } else {
        return (
          <div className="text-center d-flex flex-column align-items-center justify-content-center" style={{ height: '400px' }}>
            <CIcon icon={cilFile} size="xxl" className="text-medium-emphasis mb-3" />
            <h5 className="text-medium-emphasis">Vista previa no disponible</h5>
            <p className="text-medium-emphasis">Este tipo de documento no se puede previsualizar</p>
            <CButton
              color="primary"
              onClick={() => window.open(selectedDocument.url, '_blank')}
              className="mt-2"
            >
              <CIcon icon={cilCloudDownload} className="me-2" />
              Descargar para ver contenido
            </CButton>
          </div>
        )
      }
    } catch (error) {
      console.error('Error al renderizar el documento:', error)
      return (
        <div className="text-center d-flex flex-column align-items-center justify-content-center" style={{ height: '400px' }}>
          <h5 className="text-danger">Error al cargar el documento</h5>
          <p className="text-medium-emphasis">Por favor, intente nuevamente o descargue el documento</p>
        </div>
      )
    }
  }

  if (!expediente) {
    return (
      <div className="text-center mt-5">
        <h3>Expediente no encontrado</h3>
        <p className="text-medium-emphasis">El expediente solicitado no existe o ha sido eliminado</p>
      </div>
    )
  }

  return (
    <CRow className="p-3">
      {/* INFO DEL TRABAJADOR */}
      <CCol xs={12} className="mb-3">
        <CCard className="border-0">
          <CCardBody className="p-3 d-flex flex-row align-items-center">
            <CAvatar src={expediente.foto} size="xl" className="me-3" />

            <div>
              <h4>{expediente.nombre}</h4>
              <p className="m-0">
                {expediente.cargo} — {expediente.departamento}
              </p>
              <CBadge color="primary" className="mt-2">
                Estado: {expediente.estadoExp}
              </CBadge>
            </div>
          </CCardBody>
        </CCard>
      </CCol>

      {/* LISTA DOCUMENTOS */}
      <CCol xs={12} md={4}>
        <CCard className="border-0">
          <CCardHeader className="fw-bold">Documentos del Expediente</CCardHeader>
          <CCardBody style={{ maxHeight: '500px', overflowY: 'auto' }}>
            <CListGroup>
              {expediente.documentos.length === 0 ? (
                <div className="text-center py-4">
                  <CIcon icon={cilFile} size="xl" className="text-medium-emphasis mb-2" />
                  <p className="text-medium-emphasis m-0">No hay documentos registrados</p>
                </div>
              ) : (
                expediente.documentos.map((doc) => (
                  <CListGroupItem
                    key={doc.id}
                    className="d-flex justify-content-between align-items-center pointer"
                    style={{ 
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      marginBottom: '4px'
                    }}
                    active={selectedDocument?.id === doc.id}
                    onClick={() => setSelectedDocument(doc)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateX(4px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = ''
                    }}
                  >
                    <div className="d-flex align-items-center" style={{ minWidth: 0 }}>
                      <CIcon 
                        icon={getDocumentType(doc.nombre) === 'PDF' ? cilFile : cilImage} 
                        className="me-3" 
                      />
                      <div style={{ minWidth: 0 }}>
                        <div className="text-truncate" style={{ maxWidth: '200px' }}>
                          {doc.nombre}
                        </div>
                        <small className="text-medium-emphasis">{doc.fecha}</small>
                      </div>
                    </div>
                    <CBadge 
                      color={getDocumentType(doc.nombre) === 'PDF' ? 'danger' : 'success'}
                      shape="rounded-pill"
                    >
                      {getDocumentType(doc.nombre)}
                    </CBadge>
                  </CListGroupItem>
                ))
              )}
            </CListGroup>
          </CCardBody>
        </CCard>

        {/* HISTORIAL */}
        <CCard className="border-0 mt-3">
          <CCardHeader className="fw-bold">
            <CIcon icon={cilHistory} className="me-2" />
            Historial del Expediente
          </CCardHeader>
          <CCardBody style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {expediente.historial.length === 0 ? (
              <p className="text-center text-medium-emphasis">No hay historial registrado</p>
            ) : (
              <ul className="timeline">
                {expediente.historial.map((item, i) => (
                  <li key={i} className="timeline-item mb-3">
                    <div className="timeline-content">
                      <small className="text-medium-emphasis">
                        {new Date().toLocaleDateString('es-ES', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </small>
                      <p className="mb-0">{item}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CCardBody>
        </CCard>
      </CCol>

      {/* VISOR */}
      <CCol xs={12} md={8}>
        <CCard className="border-0 h-100">
          <CCardHeader className="fw-bold d-flex justify-content-between align-items-center">
            <div>
              {selectedDocument ? (
                <>
                  <CIcon 
                    icon={getDocumentType(selectedDocument.nombre) === 'PDF' ? cilFile : cilImage} 
                    className="me-2" 
                  />
                  <span>{selectedDocument.nombre}</span>
                </>
              ) : (
                'Vista previa de documentos'
              )}
            </div>

            {selectedDocument && (
              <div>
                <CButton
                  color="secondary"
                  variant="ghost"
                  size="sm"
                  className="me-2"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: selectedDocument.nombre,
                        url: selectedDocument.url,
                      })
                    } else {
                      navigator.clipboard.writeText(selectedDocument.url)
                      alert('Enlace copiado al portapapeles')
                    }
                  }}
                >
                  Compartir
                </CButton>
                <CButton
                  color="success"
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(selectedDocument.url, '_blank')}
                >
                  <CIcon icon={cilCloudDownload} className="me-2" />
                  Descargar
                </CButton>
              </div>
            )}
          </CCardHeader>

          <CCardBody className="p-0">
            {renderDocumentViewer()}
          </CCardBody>
        </CCard>
      </CCol>

      {/* CSS TIMELINE */}
      <style>{`
        .timeline {
          list-style: none;
          padding-left: 20px;
          border-left: 2px solid var(--cui-border-color);
          position: relative;
        }
        .timeline-item {
          position: relative;
          padding-left: 15px;
        }
        .timeline-item::before {
          content: '';
          position: absolute;
          left: -8px;
          top: 8px;
          width: 12px;
          height: 12px;
          background-color: var(--cui-primary);
          border-radius: 50%;
          border: 2px solid var(--cui-body-bg);
          box-shadow: 0 0 0 3px var(--cui-primary-border-subtle);
        }
        .timeline-content {
          background: var(--cui-tertiary-bg);
          padding: 10px 15px;
          border-radius: 6px;
          border-left: 3px solid var(--cui-primary);
        }
        
        /* Estilos para el scroll - compatibles con modo oscuro */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: var(--cui-secondary-bg);
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb {
          background: var(--cui-border-color);
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: var(--cui-border-color-translucent);
        }
        
        /* Animación para elementos activos */
        .pointer.active {
          background-color: var(--cui-primary-bg-subtle) !important;
          border-color: var(--cui-primary) !important;
          border-left: 4px solid var(--cui-primary) !important;
        }
        
        /* Asegurar que los textos usen variables de tema */
        .text-muted {
          color: var(--cui-secondary-color) !important;
        }
        
        .text-medium-emphasis {
          color: var(--cui-body-color) !important;
          opacity: 0.8;
        }
      `}</style>
    </CRow>
  )
}

export default VerExpediente