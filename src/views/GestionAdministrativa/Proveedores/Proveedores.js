import React from 'react'
import {
  CCard,
  CCardBody,
  CRow,
  CCol,
  CButton,
  CBadge,
  CFormInput,
  CFormSelect,
  CInputGroup,
  CInputGroupText,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CForm,
  CAlert,
  CFormLabel,
  CCardHeader,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import {
  cilPlus,
  cilPencil,
  cilTrash,
  cilBuilding,
  cilTags,
  cilPeople,
  cilLocationPin,
  cilPhone,
  cilCheckCircle,
  cilWarning,
  cilSearch,
  cilSync,
  cilInbox,
  cilCloudDownload,
  cilPrint,
} from '@coreui/icons'
import useProveedores from './hooks/useProveedores'
import useToast from '../../usuarios/_shared/useToast'
import useConfirmModal from '../../usuarios/_shared/useConfirmModal'
import { CATEGORIAS_PROVEEDOR, ESTADOS_PROVEEDOR } from './constants/proveedoresConstants'

const Proveedores = () => {
  const { showToast } = useToast()
  const { ConfirmModal, confirm } = useConfirmModal()
  const {
    loading,
    error: errores,
    showModal,
    modalMode,
    proveedorEditando,
    filtros,
    proveedores,
    todosProveedores,
    estadisticas,
    formData,
    setFormData,
    abrirModalCrear,
    abrirModalEditar,
    cerrarModal,
    handleFiltroChange,
    limpiarFiltros,
    handleInputChange,
    handleBlur,
    validarFormulario,
    agregarProveedor,
    editarProveedor,
    eliminarProveedor,
    exportarCSV,
  } = useProveedores()

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validarFormulario()) return

    if (modalMode === 'create') {
      agregarProveedor(formData)
      showToast('Proveedor registrado exitosamente', 'success')
    } else {
      editarProveedor(proveedorEditando.id, formData)
      showToast('Proveedor actualizado exitosamente', 'success')
    }
    cerrarModal()
  }

  const handleEliminar = async (prov) => {
    const ok = await confirm(
      'Eliminar proveedor',
      `¿Está seguro de eliminar el proveedor "${prov.nombre}"?`,
    )
    if (ok) {
      const resultado = eliminarProveedor(prov.id)
      if (!resultado.success) {
        showToast(resultado.error, 'danger')
      } else {
        showToast('Proveedor eliminado', 'success')
      }
    }
  }

  return (
    <>
      <CRow className="mb-3 align-items-center">
        <CCol xs={12} md={6}>
          <h4 className="mb-0 fw-bold">
            <CIcon icon={cilPeople} className="me-2 text-eco" />
            Proveedores Autorizados
          </h4>
          <small className="text-muted">
            {proveedores.length} de {todosProveedores.length} proveedores
          </small>
        </CCol>
        <CCol xs={12} md={6} className="text-md-end">
          <CButton color="success" onClick={abrirModalCrear}>
            <CIcon icon={cilPlus} className="me-2" />
            Nuevo Proveedor
          </CButton>
        </CCol>
      </CRow>

      <CCard className="eco-card mb-4">
        <CCardBody>
          <CRow className="mb-3 g-3">
            <CCol xs={12} md={4}>
              <CInputGroup>
                <CInputGroupText className="bg-eco-soft border-end-0">
                  <CIcon icon={cilSearch} className="text-eco" />
                </CInputGroupText>
                <CFormInput
                  placeholder="Buscar por nombre, RIF o contacto..."
                  value={filtros.busqueda}
                  onChange={(e) => handleFiltroChange('busqueda', e.target.value)}
                  className="border-start-0"
                />
              </CInputGroup>
            </CCol>
            <CCol xs={6} md={3}>
              <CFormSelect
                value={filtros.estado}
                onChange={(e) => handleFiltroChange('estado', e.target.value)}
              >
                <option value="">Todos los estados</option>
                {ESTADOS_PROVEEDOR.map((est) => (
                  <option key={est.value} value={est.value}>
                    {est.label}
                  </option>
                ))}
              </CFormSelect>
            </CCol>
            <CCol xs={6} md={3}>
              <CFormSelect
                value={filtros.categoria}
                onChange={(e) => handleFiltroChange('categoria', e.target.value)}
              >
                <option value="">Todas las categorías</option>
                {CATEGORIAS_PROVEEDOR.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </CFormSelect>
            </CCol>
            <CCol xs={12} md={2}>
              <CButton
                color="secondary"
                variant="outline"
                className="w-100"
                onClick={limpiarFiltros}
                disabled={!filtros.busqueda && !filtros.estado && !filtros.categoria}
              >
                <CIcon icon={cilSync} className="me-1" />
                Limpiar
              </CButton>
            </CCol>
          </CRow>

          <CRow className="mb-3">
            <CCol xs={12}>
              <div className="d-flex gap-3 flex-wrap">
                <CBadge color="success" className="px-3 py-2">
                  Activos: {estadisticas.activos}
                </CBadge>
                <CBadge color="secondary" className="px-3 py-2">
                  Inactivos: {estadisticas.inactivos}
                </CBadge>
                <CBadge color="warning" className="px-3 py-2">
                  Suspendidos: {estadisticas.suspendidos}
                </CBadge>
                <CBadge color="info" className="px-3 py-2">
                  Total: {estadisticas.total}
                </CBadge>
              </div>
            </CCol>
          </CRow>

          {proveedores.length === 0 ? (
            <div className="text-center py-5">
              <CIcon icon={cilSearch} size="4xl" className="text-muted mb-3" />
              <h6 className="text-muted">No se encontraron proveedores</h6>
              <p className="text-muted small">Intenta con otros términos de búsqueda</p>
            </div>
          ) : (
            <CRow>
              {proveedores.map((prov) => (
                <CCol md={6} lg={4} key={prov.id} className="mb-4">
                  <CCard className="h-100 eco-card">
                    <CCardBody>
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div className="bg-success-subtle rounded-circle d-flex p-2">
                          <CIcon icon={cilBuilding} size="lg" className="text-success m-auto" />
                        </div>
                        <CBadge
                          color={
                            prov.estado === 'Activo'
                              ? 'success'
                              : prov.estado === 'Suspendido'
                                ? 'warning'
                                : 'secondary'
                          }
                        >
                          {prov.estado}
                        </CBadge>
                      </div>

                      <h6 className="fw-bold mb-1">{prov.nombre}</h6>
                      <small className="text-muted d-block mb-3">RIF: {prov.rif}</small>

                      <div className="small mb-2">
                        <CIcon icon={cilTags} className="me-2 text-muted" />
                        {prov.categoria || 'Sin categoría'}
                      </div>
                      <div className="small mb-2">
                        <CIcon icon={cilPeople} className="me-2 text-muted" />
                        {prov.contacto || 'Sin contacto'}
                      </div>
                      <div className="small mb-2">
                        <CIcon icon={cilPhone} className="me-2 text-muted" />
                        {prov.telefono || 'Sin teléfono'}
                      </div>
                      <div className="small mb-2">
                        <CIcon icon={cilInbox} className="me-2 text-muted" />
                        {prov.email || 'Sin email'}
                      </div>
                      <div className="small text-muted mb-3">
                        <CIcon icon={cilLocationPin} className="me-2" />
                        {prov.direccion || 'Sin dirección'}
                      </div>

                      <div className="d-flex justify-content-between align-items-center border-top pt-3">
                        <small className="text-muted">Proveedor</small>
                        <div className="btn-group btn-group-sm">
                          <CButton
                            size="sm"
                            color="warning"
                            variant="outline"
                            onClick={() => abrirModalEditar(prov)}
                          >
                            <CIcon icon={cilPencil} />
                          </CButton>
                          <CButton
                            size="sm"
                            color="danger"
                            variant="outline"
                            onClick={() => handleEliminar(prov)}
                          >
                            <CIcon icon={cilTrash} />
                          </CButton>
                        </div>
                      </div>
                    </CCardBody>
                  </CCard>
                </CCol>
              ))}
            </CRow>
          )}

          {proveedores.length > 0 && (
            <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
              <CButton color="outline-success" onClick={exportarCSV}>
                <CIcon icon={cilCloudDownload} className="me-2" />
                Exportar CSV
              </CButton>
            </div>
          )}
        </CCardBody>
      </CCard>

      <CModal visible={showModal} onClose={cerrarModal} size="lg" className="eco-modal">
        <CModalHeader closeButton className="eco-card-header">
          <CModalTitle className="fw-bold">
            <CIcon icon={cilBuilding} className="me-2" />
            {modalMode === 'create' ? 'Nuevo Proveedor' : 'Editar Proveedor'}
          </CModalTitle>
        </CModalHeader>
        <CForm onSubmit={handleSubmit}>
          <CModalBody>
            {errores && Object.keys(errores).length > 0 && (
              <CAlert color="danger" className="mb-3">
                <CIcon icon={cilWarning} className="me-2" />
                Por favor corrija los errores indicados
              </CAlert>
            )}

            <CRow className="g-3">
              <CCol md={12}>
                <CFormLabel>Nombre o Razón Social *</CFormLabel>
                <CFormInput
                  value={formData.nombre}
                  onChange={(e) => handleInputChange('nombre', e.target.value)}
                  onBlur={() => handleBlur('nombre')}
                  placeholder="Ej: Tecnología Venezuela C.A."
                  maxLength={100}
                  invalid={!!errores?.nombre}
                />
                {errores?.nombre && <small className="text-danger">{errores.nombre}</small>}
              </CCol>

              <CCol md={6}>
                <CFormLabel>RIF / Cédula *</CFormLabel>
                <CFormInput
                  value={formData.rif}
                  onChange={(e) => handleInputChange('rif', e.target.value.toUpperCase())}
                  onBlur={() => handleBlur('rif')}
                  placeholder="J-30123456-7"
                  invalid={!!errores?.rif}
                />
                {errores?.rif && <small className="text-danger">{errores.rif}</small>}
              </CCol>

              <CCol md={6}>
                <CFormLabel>Categoría *</CFormLabel>
                <CFormSelect
                  value={formData.categoria}
                  onChange={(e) => handleInputChange('categoria', e.target.value)}
                  onBlur={() => handleBlur('categoria')}
                  invalid={!!errores?.categoria}
                >
                  <option value="">Seleccionar categoría</option>
                  {CATEGORIAS_PROVEEDOR.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </CFormSelect>
                {errores?.categoria && <small className="text-danger">{errores.categoria}</small>}
              </CCol>

              <CCol md={6}>
                <CFormLabel>Persona de Contacto</CFormLabel>
                <CFormInput
                  value={formData.contacto}
                  onChange={(e) => handleInputChange('contacto', e.target.value)}
                  onBlur={() => handleBlur('contacto')}
                  placeholder="Ej: Ing. Roberto Sánchez"
                  maxLength={80}
                  invalid={!!errores?.contacto}
                />
                {errores?.contacto && <small className="text-danger">{errores.contacto}</small>}
              </CCol>

              <CCol md={6}>
                <CFormLabel>Teléfono</CFormLabel>
                <CFormInput
                  value={formData.telefono}
                  onChange={(e) => handleInputChange('telefono', e.target.value)}
                  onBlur={() => handleBlur('telefono')}
                  placeholder="+58 276-1234567"
                  invalid={!!errores?.telefono}
                />
                {errores?.telefono && <small className="text-danger">{errores.telefono}</small>}
              </CCol>

              <CCol md={12}>
                <CFormLabel>Correo Electrónico</CFormLabel>
                <CFormInput
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  placeholder="correo@empresa.com"
                  invalid={!!errores?.email}
                />
                {errores?.email && <small className="text-danger">{errores.email}</small>}
              </CCol>

              <CCol md={12}>
                <CFormLabel>Dirección</CFormLabel>
                <CFormInput
                  value={formData.direccion}
                  onChange={(e) => handleInputChange('direccion', e.target.value)}
                  onBlur={() => handleBlur('direccion')}
                  placeholder="Dirección completa de la empresa"
                  maxLength={200}
                  invalid={!!errores?.direccion}
                />
                {errores?.direccion && <small className="text-danger">{errores.direccion}</small>}
              </CCol>

              <CCol md={6}>
                <CFormLabel>Estado</CFormLabel>
                <CFormSelect
                  value={formData.estado}
                  onChange={(e) => handleInputChange('estado', e.target.value)}
                >
                  {ESTADOS_PROVEEDOR.map((est) => (
                    <option key={est.value} value={est.value}>
                      {est.label}
                    </option>
                  ))}
                </CFormSelect>
              </CCol>
            </CRow>
          </CModalBody>
          <CModalFooter>
            <CButton color="secondary" onClick={cerrarModal}>
              Cancelar
            </CButton>
            <CButton type="submit" color="success">
              <CIcon icon={cilCheckCircle} className="me-2" />
              {modalMode === 'create' ? 'Registrar Proveedor' : 'Guardar Cambios'}
            </CButton>
          </CModalFooter>
        </CForm>
      </CModal>
      <ConfirmModal />
    </>
  )
}

export default Proveedores
