import React, { useState, useEffect } from 'react'
import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CButton,
  CForm,
  CRow,
  CCol,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CFormTextarea,
  CInputGroup,
  CInputGroupText,
  CAlert,
  CBadge,
  CCard,
  CCardBody,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilCheckCircle, cilWarning, cilInfo } from '@coreui/icons'
import { getEstadoColor, formatearMoneda } from '../utils/inventarioUtils'
import { CATEGORIAS, DEPARTAMENTOS, UBICACIONES } from '../constants/inventarioConstants'

const InventarioModals = ({
  visible,
  modalType,
  selectedItem,
  onClose,
  formActivo,
  setFormActivo,
  formMovimiento,
  setFormMovimiento,
  proveedores,
  onAgregarActivo,
  onRegistrarMovimiento,
  activos,
  cuadrillas,
}) => {
  const [errores, setErrores] = useState({})
  const [activoSeleccionado, setActivoSeleccionado] = useState(null)

  const titulos = {
    activo: 'Nuevo Activo',
    editar: 'Editar Activo',
    detalle: 'Detalle del Activo',
    movimiento: 'Registro de Movimiento',
  }

  useEffect(() => {
    if (formMovimiento.activoId) {
      const activo = activos.find((a) => a.id === parseInt(formMovimiento.activoId))
      setActivoSeleccionado(activo || null)
      if (activo) {
        setFormMovimiento((prev) => ({
          ...prev,
          ubicacionOrigen: activo.ubicacion || '',
        }))
      }
    } else {
      setActivoSeleccionado(null)
    }
  }, [formMovimiento.activoId, activos])

  const handleProveedorChange = (e) => {
    const selectedId = e.target.value
    const prov = proveedores.find((p) => p.id === parseInt(selectedId))
    setFormActivo({
      ...formActivo,
      proveedorId: selectedId,
      proveedorNombre: prov ? prov.nombre : '',
    })
  }

  const handleActivoChange = (e) => {
    const valor = e.target.value
    setFormMovimiento({ ...formMovimiento, activoId: valor })
    if (errores.activoId) {
      setErrores((prev) => ({ ...prev, activoId: '' }))
    }
  }

  const validarMovimiento = () => {
    const nuevosErrores = {}

    if (!formMovimiento.tipo) {
      nuevosErrores.tipo = 'Seleccione el tipo de movimiento'
    }

    if (!formMovimiento.activoId) {
      nuevosErrores.activoId = 'Debe seleccionar un activo'
    }

    if (formMovimiento.ubicacionDestino === 'Cuadrilla Asignada' && !formMovimiento.cuadrillaId) {
      nuevosErrores.cuadrillaId = 'Seleccione una cuadrilla'
    }

    if (
      formMovimiento.ubicacionOrigen &&
      formMovimiento.ubicacionDestino &&
      formMovimiento.ubicacionOrigen === formMovimiento.ubicacionDestino &&
      formMovimiento.tipo === 'Transferencia'
    ) {
      nuevosErrores.ubicacionDestino = 'En transferencia, origen y destino no pueden ser iguales'
    }

    if (!formMovimiento.ubicacionDestino?.trim()) {
      nuevosErrores.ubicacionDestino = 'La ubicacion de destino es obligatoria'
    }

    if (!formMovimiento.motivo?.trim()) {
      nuevosErrores.motivo = 'El motivo del movimiento es obligatorio'
    } else if (formMovimiento.motivo.length > 100) {
      nuevosErrores.motivo = 'El motivo no puede exceder 100 caracteres'
    } else if (formMovimiento.motivo.length < 10) {
      nuevosErrores.motivo = 'El motivo debe tener al menos 10 caracteres'
    }

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const handleSubmitMovimiento = (e) => {
    e.preventDefault()
    if (validarMovimiento()) {
      const referenciaGenerada = `MOV-${Date.now().toString(36).toUpperCase()}-${formMovimiento.tipo.substring(0, 3).toUpperCase()}`
      const movimientoData = {
        ...formMovimiento,
        referencia: referenciaGenerada,
        usuario: 'Administrador',
        fecha: new Date().toLocaleString(),
      }
      onRegistrarMovimiento(movimientoData)
      setErrores({})
    }
  }

  const getReferenciaPreview = () => {
    if (formMovimiento.tipo) {
      return `MOV-XXXX-${formMovimiento.tipo.substring(0, 3).toUpperCase()}`
    }
    return 'MOV-XXXX-XXX'
  }

  return (
    <CModal
      visible={visible}
      onClose={onClose}
      size={modalType === 'detalle' ? 'lg' : 'xl'}
      className="eco-modal"
    >
      <CModalHeader closeButton className="eco-card-header">
        <CModalTitle className="fw-bold">
          <CIcon icon={cilInfo} className="me-2" />
          {titulos[modalType]}
        </CModalTitle>
      </CModalHeader>

      <CModalBody>
        {errores && Object.keys(errores).length > 0 && (
          <CAlert color="danger" className="d-flex align-items-center">
            <CIcon icon={cilWarning} className="flex-shrink-0 me-2" />
            <div>Por favor corrija los errores indicados en el formulario</div>
          </CAlert>
        )}

        {modalType === 'activo' && (
          <CForm onSubmit={onAgregarActivo}>
            <div className="border-bottom pb-2 mb-3">
              <h6 className="text-eco mb-1">
                <CIcon icon={cilInfo} className="me-2" />
                IDENTIFICACIÓN DEL ACTIVO
              </h6>
            </div>
            <CRow className="g-3 mb-3">
              <CCol md={4}>
                <CFormLabel>Codigo del Activo</CFormLabel>
                <CInputGroup>
                  <CInputGroupText className="bg-eco-soft">
                    <CIcon icon={cilInfo} />
                  </CInputGroupText>
                  <CFormInput
                    value={
                      formActivo.codigo ||
                      `MINECO-${formActivo.categoria?.substring(0, 3).toUpperCase() || 'XXX'}-${String(activos.length + 1).padStart(3, '0')}`
                    }
                    onChange={(e) => setFormActivo({ ...formActivo, codigo: e.target.value })}
                    placeholder="MINECO-IT-001"
                    maxLength={30}
                  />
                </CInputGroup>
                <small className="text-muted d-block mt-1">
                  Se genera automaticamente si se deja vacio
                </small>
              </CCol>
              <CCol md={8}>
                <CFormLabel>Nombre del Activo *</CFormLabel>
                <CFormInput
                  value={formActivo.nombre}
                  onChange={(e) => setFormActivo({ ...formActivo, nombre: e.target.value })}
                  placeholder="Ej: Servidor Dell PowerEdge T340"
                  invalid={!!errores?.nombre}
                  maxLength={30}
                  required
                />
                {errores?.nombre && <small className="text-danger">{errores.nombre}</small>}
              </CCol>
            </CRow>

            <CRow className="g-3 mb-3">
              <CCol md={6}>
                <CFormLabel>Modelo</CFormLabel>
                <CFormInput
                  value={formActivo.modelo}
                  onChange={(e) => setFormActivo({ ...formActivo, modelo: e.target.value })}
                  placeholder="PowerEdge T340"
                  maxLength={30}
                />
              </CCol>
              <CCol md={6}>
                <CFormLabel>Marca</CFormLabel>
                <CFormInput
                  value={formActivo.marca}
                  onChange={(e) => setFormActivo({ ...formActivo, marca: e.target.value })}
                  placeholder="Dell, HP, Lenovo"
                  maxLength={30}
                />
              </CCol>
            </CRow>

            {formActivo.categoria === 'Vehículos' && (
              <CCard className="eco-surface border mb-3">
                <CCardBody>
                  <small className="text-eco fw-bold d-block mb-2">DATOS DEL VEHÍCULO</small>
                  <CRow className="g-3">
                    <CCol md={4}>
                      <CFormLabel>Matricula *</CFormLabel>
                      <CFormInput
                        value={formActivo.matricula}
                        onChange={(e) =>
                          setFormActivo({ ...formActivo, matricula: e.target.value })
                        }
                        placeholder="ABC-1234"
                        maxLength={30}
                        invalid={!!errores?.matricula}
                      />
                      {errores?.matricula && (
                        <small className="text-danger">{errores.matricula}</small>
                      )}
                    </CCol>
                    <CCol md={4}>
                      <CFormLabel>Tipo de Vehículo *</CFormLabel>
                      <CFormSelect
                        value={formActivo.tipoVehiculo}
                        onChange={(e) =>
                          setFormActivo({ ...formActivo, tipoVehiculo: e.target.value })
                        }
                        invalid={!!errores?.tipoVehiculo}
                      >
                        <option value="">Seleccionar tipo</option>
                        <option value="Carro">Carro</option>
                        <option value="Camioneta">Camioneta</option>
                        <option value="Motocicleta">Motocicleta</option>
                        <option value="Camión">Camión</option>
                        <option value="Van">Van</option>
                      </CFormSelect>
                      {errores?.tipoVehiculo && (
                        <small className="text-danger">{errores.tipoVehiculo}</small>
                      )}
                    </CCol>
                    <CCol md={4}>
                      <CFormLabel>Color</CFormLabel>
                      <CFormInput
                        value={formActivo.color}
                        onChange={(e) => setFormActivo({ ...formActivo, color: e.target.value })}
                        placeholder="Negro, Blanco, Gris"
                        maxLength={30}
                      />
                    </CCol>
                  </CRow>
                </CCardBody>
              </CCard>
            )}

            <div className="border-bottom pb-2 mb-3 mt-4">
              <h6 className="text-eco mb-1">
                <CIcon icon={cilInfo} className="me-2" />
                CLASIFICACIÓN
              </h6>
            </div>
            <CRow className="g-3 mb-3">
              <CCol md={6}>
                <CFormLabel>Categoria *</CFormLabel>
                <CFormSelect
                  value={formActivo.categoria}
                  onChange={(e) => setFormActivo({ ...formActivo, categoria: e.target.value })}
                  invalid={!!errores?.categoria}
                  required
                >
                  <option value="">Seleccionar categoria</option>
                  {CATEGORIAS.map((cat) => (
                    <option key={cat.id} value={cat.nombre}>
                      {cat.nombre}
                    </option>
                  ))}
                </CFormSelect>
                {errores?.categoria && <small className="text-danger">{errores.categoria}</small>}
              </CCol>
              <CCol md={6}>
                <CFormLabel>Tipo de Activo *</CFormLabel>
                <CFormSelect
                  value={formActivo.tipoActivo}
                  onChange={(e) => setFormActivo({ ...formActivo, tipoActivo: e.target.value })}
                  required
                >
                  <option value="contable">Contable (multiple unidades)</option>
                  <option value="unitario">Unitario (bien unico)</option>
                </CFormSelect>
                <small className="text-muted d-block mt-1">
                  {formActivo.tipoActivo === 'contable'
                    ? 'Ej: herramientas, cables. Se puede mover cantidad parcial.'
                    : 'Ej: laptops, servidores. Siempre se mueve como 1 unidad.'}
                </small>
              </CCol>
            </CRow>

            <CRow className="g-3 mb-3">
              <CCol md={6}>
                <CFormLabel>Departamento *</CFormLabel>
                <CFormSelect
                  value={formActivo.departamento}
                  onChange={(e) => setFormActivo({ ...formActivo, departamento: e.target.value })}
                  invalid={!!errores?.departamento}
                  required
                >
                  <option value="">Seleccionar</option>
                  {DEPARTAMENTOS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </CFormSelect>
                {errores?.departamento && (
                  <small className="text-danger">{errores.departamento}</small>
                )}
              </CCol>
              <CCol md={6}>
                <CFormLabel>Ubicacion *</CFormLabel>
                <CFormSelect
                  value={formActivo.ubicacion}
                  onChange={(e) => setFormActivo({ ...formActivo, ubicacion: e.target.value })}
                  invalid={!!errores?.ubicacion}
                  required
                >
                  <option value="">Seleccionar</option>
                  {UBICACIONES.map((u) => (
                    <option key={u.id} value={u.nombre}>
                      {u.nombre}
                    </option>
                  ))}
                </CFormSelect>
                {errores?.ubicacion && <small className="text-danger">{errores.ubicacion}</small>}
              </CCol>
            </CRow>

            <div className="border-bottom pb-2 mb-3 mt-4">
              <h6 className="text-eco mb-1">
                <CIcon icon={cilInfo} className="me-2" />
                VALOR Y PROVEEDOR
              </h6>
            </div>
            <CRow className="g-3 mb-3">
              <CCol md={6}>
                <CFormLabel>Valor de Compra ($) *</CFormLabel>
                <CInputGroup>
                  <CInputGroupText>$</CInputGroupText>
                  <CFormInput
                    type="number"
                    step="0.01"
                    min="0"
                    value={formActivo.valorCompra}
                    onChange={(e) => {
                      const val = e.target.value
                      setFormActivo({ ...formActivo, valorCompra: val, valorActual: val })
                    }}
                    placeholder="0.00"
                    invalid={!!errores?.valorCompra}
                    required
                  />
                </CInputGroup>
                <small className="text-muted d-block mt-1">
                  Valor Actual = Valor de Compra (sin depreciacion)
                </small>
                {errores?.valorCompra && (
                  <small className="text-danger d-block">{errores.valorCompra}</small>
                )}
              </CCol>
              <CCol md={6}>
                <CFormLabel>Proveedor</CFormLabel>
                <CFormSelect value={formActivo.proveedorId} onChange={handleProveedorChange}>
                  <option value="">Seleccionar proveedor (opcional)</option>
                  {proveedores
                    .filter((p) => p.estado === 'Activo')
                    .map((prov) => (
                      <option key={prov.id} value={prov.id}>
                        {prov.nombre} - {prov.rif}
                      </option>
                    ))}
                </CFormSelect>
              </CCol>
            </CRow>

            <div className="border-bottom pb-2 mb-3 mt-4">
              <h6 className="text-eco mb-1">
                <CIcon icon={cilInfo} className="me-2" />
                DESCRIPCIÓN
              </h6>
            </div>
            <CRow className="g-3 mb-3">
              <CCol md={12}>
                <CFormLabel>Observaciones</CFormLabel>
                <CFormTextarea
                  rows={2}
                  maxLength={50}
                  value={formActivo.descripcion}
                  onChange={(e) => setFormActivo({ ...formActivo, descripcion: e.target.value })}
                  placeholder="Observaciones breves del activo"
                />
                <small className="text-muted d-block">
                  {formActivo.descripcion?.length || 0}/50 caracteres
                </small>
              </CCol>
            </CRow>

            <CRow className="g-3 mt-3">
              <CCol md={12}>
                <div className="border rounded p-3 eco-surface">
                  <small className="text-muted fw-bold d-block mb-2">
                    INFORMACION DEL REGISTRO
                  </small>
                  <CRow>
                    <CCol md={4}>
                      <small className="text-muted">Fecha y Hora</small>
                      <div>{new Date().toLocaleString('es-VE')}</div>
                    </CCol>
                    <CCol md={4}>
                      <small className="text-muted">Usuario Responsable</small>
                      <div>Administrador</div>
                    </CCol>
                    <CCol md={4}>
                      <small className="text-muted">Estado Inicial</small>
                      <CBadge color="success" className="px-2">
                        Disponible
                      </CBadge>
                    </CCol>
                  </CRow>
                </div>
              </CCol>
            </CRow>

            <CModalFooter className="mt-4">
              <CButton color="secondary" onClick={onClose}>
                Cancelar
              </CButton>
              <CButton type="submit" color="success" className="fw-bold" onClick={onAgregarActivo}>
                <CIcon icon={cilCheckCircle} className="me-2" />
                Registrar Activo
              </CButton>
            </CModalFooter>
          </CForm>
        )}

        {modalType === 'movimiento' && (
          <CForm onSubmit={handleSubmitMovimiento}>
            <CRow className="g-3">
              <CCol md={6}>
                <CFormLabel>Tipo de Movimiento *</CFormLabel>
                <CFormSelect
                  value={formMovimiento.tipo}
                  onChange={(e) => {
                    setFormMovimiento({ ...formMovimiento, tipo: e.target.value })
                    if (errores.tipo) setErrores((prev) => ({ ...prev, tipo: '' }))
                  }}
                  invalid={!!errores.tipo}
                >
                  <option value="">Seleccionar tipo</option>
                  <option value="Asignacion">Asignacion</option>
                  <option value="Transferencia">Transferencia</option>
                  <option value="Mantenimiento">Mantenimiento</option>
                  <option value="Reparacion">Reparacion</option>
                  <option value="Baja">Baja Tecnica</option>
                </CFormSelect>
                {errores.tipo && <small className="text-danger">{errores.tipo}</small>}
                <small className="text-muted d-block mt-1">
                  Seleccione el tipo segun naturaleza del movimiento
                </small>
              </CCol>

              <CCol md={6}>
                <CFormLabel>Activo a Mover *</CFormLabel>
                <CFormSelect
                  value={formMovimiento.activoId}
                  onChange={handleActivoChange}
                  invalid={!!errores.activoId}
                >
                  <option value="">Seleccionar activo del inventario</option>
                  {activos.map((act) => (
                    <option key={act.id} value={act.id}>
                      {act.codigo} - {act.nombre} ({act.estado})
                    </option>
                  ))}
                </CFormSelect>
                {errores.activoId && <small className="text-danger">{errores.activoId}</small>}
              </CCol>
            </CRow>

            {activoSeleccionado && (
              <CCard className="eco-surface border mt-3 mb-3">
                <CCardBody className="py-2 px-3">
                  <CRow className="align-items-center">
                    <CCol md={3}>
                      <small className="text-muted">Codigo</small>
                      <div className="fw-bold">{activoSeleccionado.codigo}</div>
                    </CCol>
                    <CCol md={3}>
                      <small className="text-muted">Nombre</small>
                      <div className="fw-bold">{activoSeleccionado.nombre}</div>
                    </CCol>
                    <CCol md={2}>
                      <small className="text-muted">Categoria</small>
                      <div>{activoSeleccionado.categoria}</div>
                    </CCol>
                    <CCol md={2}>
                      <small className="text-muted">Estado Actual</small>
                      <div>
                        <CBadge color={getEstadoColor(activoSeleccionado.estado)}>
                          {activoSeleccionado.estado}
                        </CBadge>
                      </div>
                    </CCol>
                    <CCol md={2}>
                      <small className="text-muted">Tipo</small>
                      <div>
                        <CBadge
                          color={activoSeleccionado.tipoActivo === 'unitario' ? 'info' : 'warning'}
                        >
                          {activoSeleccionado.tipoActivo === 'unitario' ? 'Unitario' : 'Contable'}
                        </CBadge>
                      </div>
                    </CCol>
                    <CCol md={2}>
                      <small className="text-muted">Ubicacion Actual</small>
                      <div>{activoSeleccionado.ubicacion}</div>
                    </CCol>
                  </CRow>
                </CCardBody>
              </CCard>
            )}

            <CRow className="g-3 mt-2">
              <CCol md={6}>
                <CFormLabel>Ubicacion de Origen</CFormLabel>
                <CInputGroup>
                  <CInputGroupText className="bg-eco-soft">
                    <CIcon icon={cilInfo} />
                  </CInputGroupText>
                  <CFormInput
                    value={formMovimiento.ubicacionOrigen || 'Sin ubicacion'}
                    disabled
                    className="bg-white"
                  />
                </CInputGroup>
                <small className="text-muted d-block mt-1">
                  Se captura automaticamente de la ubicacion actual del activo
                </small>
              </CCol>

              <CCol md={6}>
                <CFormLabel>Ubicacion de Destino *</CFormLabel>
                <CFormSelect
                  value={formMovimiento.ubicacionDestino}
                  onChange={(e) => {
                    setFormMovimiento({ ...formMovimiento, ubicacionDestino: e.target.value })
                    if (errores.ubicacionDestino)
                      setErrores((prev) => ({ ...prev, ubicacionDestino: '' }))
                  }}
                  invalid={!!errores.ubicacionDestino}
                >
                  <option value="">Seleccionar nueva ubicacion</option>
                  {UBICACIONES.map((u) => (
                    <option key={u.id} value={u.nombre}>
                      {u.nombre}
                    </option>
                  ))}
                  <option value="Cuadrilla Asignada">Cuadrilla Asignada</option>
                  <option value="Mantenimiento Externo">Mantenimiento Externo</option>
                </CFormSelect>
                {errores.ubicacionDestino && (
                  <small className="text-danger">{errores.ubicacionDestino}</small>
                )}
              </CCol>
            </CRow>

            {formMovimiento.ubicacionDestino === 'Cuadrilla Asignada' && (
              <CRow className="g-3 mt-2">
                <CCol md={12}>
                  <CFormLabel>Asignar a Cuadrilla *</CFormLabel>
                  <CFormSelect
                    value={formMovimiento.cuadrillaId || ''}
                    onChange={(e) =>
                      setFormMovimiento({
                        ...formMovimiento,
                        cuadrillaId: e.target.value,
                        cuadrillaNombre: e.target.options[e.target.selectedIndex].text,
                      })
                    }
                  >
                    <option value="">Seleccionar cuadrilla</option>
                    {cuadrillas?.map((c) => (
                      <option key={c.id || c.nombre} value={c.id || c.nombre}>
                        {c.nombre} {c.zona ? `- ${c.zona}` : ''}
                      </option>
                    ))}
                    {!cuadrillas?.length && (
                      <>
                        <option value="Cuadrilla A">Cuadrilla A - Zona Norte</option>
                        <option value="Cuadrilla B">Cuadrilla B - Zona Sur</option>
                        <option value="Cuadrilla C">Cuadrilla C - Centro</option>
                      </>
                    )}
                  </CFormSelect>
                </CCol>
              </CRow>
            )}

            <CRow className="g-3 mt-2">
              {activoSeleccionado?.tipoActivo === 'contable' ? (
                <CCol md={6}>
                  <CFormLabel>Cantidad de Unidades *</CFormLabel>
                  <CFormInput
                    type="number"
                    min="1"
                    value={formMovimiento.cantidad || 1}
                    onChange={(e) =>
                      setFormMovimiento({
                        ...formMovimiento,
                        cantidad: parseInt(e.target.value) || 1,
                      })
                    }
                  />
                  <small className="text-muted d-block mt-1">
                    Activo contable: puede mover cantidad parcial
                  </small>
                </CCol>
              ) : (
                <CCol md={6}>
                  <CFormLabel>Cantidad de Unidades</CFormLabel>
                  <CInputGroup>
                    <CInputGroupText className="bg-eco-soft">
                      <CIcon icon={cilInfo} />
                    </CInputGroupText>
                    <CFormInput value="1" disabled className="bg-white" />
                  </CInputGroup>
                  <small className="text-muted d-block mt-1">
                    Activo unitario: siempre se mueve como 1 unidad
                  </small>
                </CCol>
              )}
              <CCol md={6}>
                <CFormLabel>Numero de Referencia</CFormLabel>
                <CInputGroup>
                  <CInputGroupText className="bg-eco-soft">
                    <CIcon icon={cilInfo} />
                  </CInputGroupText>
                  <CFormInput value={getReferenciaPreview()} disabled className="bg-white" />
                </CInputGroup>
                <small className="text-muted d-block mt-1">
                  Se generara automaticamente al guardar
                </small>
              </CCol>
            </CRow>

            <CRow className="g-3 mt-2">
              <CCol md={12}>
                <CFormLabel>Motivo / Justificacion del Movimiento *</CFormLabel>
                <CFormTextarea
                  rows={3}
                  maxLength={100}
                  value={formMovimiento.motivo}
                  onChange={(e) => {
                    setFormMovimiento({ ...formMovimiento, motivo: e.target.value })
                    if (errores.motivo) setErrores((prev) => ({ ...prev, motivo: '' }))
                  }}
                  placeholder="Describa el motivo y justificacion del movimiento. Minimo 10, maximo 100 caracteres."
                  invalid={!!errores.motivo}
                />
                {errores.motivo ? (
                  <small className="text-danger">{errores.motivo}</small>
                ) : (
                  <small className="text-muted d-block">
                    {formMovimiento.motivo?.length || 0}/100 caracteres (minimo 10)
                  </small>
                )}
              </CCol>
            </CRow>

            <CRow className="g-3 mt-3">
              <CCol md={12}>
                <div className="border rounded p-3 eco-surface">
                  <small className="text-muted fw-bold d-block mb-2">
                    INFORMACION DEL REGISTRO
                  </small>
                  <CRow>
                    <CCol md={4}>
                      <small className="text-muted">Fecha y Hora</small>
                      <div>{new Date().toLocaleString('es-VE')}</div>
                    </CCol>
                    <CCol md={4}>
                      <small className="text-muted">Usuario Responsable</small>
                      <div>Administrador</div>
                    </CCol>
                    <CCol md={4}>
                      <small className="text-muted">Estado</small>
                      <CBadge color="success" className="px-2">
                        Pendiente de Confirmar
                      </CBadge>
                    </CCol>
                  </CRow>
                </div>
              </CCol>
            </CRow>

            <CModalFooter className="mt-4">
              <CButton color="secondary" onClick={onClose}>
                Cancelar
              </CButton>
              <CButton type="submit" color="primary" className="fw-bold">
                <CIcon icon={cilCheckCircle} className="me-2" />
                Registrar Movimiento
              </CButton>
            </CModalFooter>
          </CForm>
        )}

        {modalType === 'detalle' && selectedItem && (
          <div>
            <CRow className="mb-4">
              <CCol md={8}>
                <h5 className="fw-bold">{selectedItem.nombre}</h5>
                <p className="text-muted">{selectedItem.descripcion}</p>
              </CCol>
              <CCol md={4} className="text-end">
                <CBadge color={getEstadoColor(selectedItem.estado)} className="px-3 py-2">
                  {selectedItem.estado}
                </CBadge>
              </CCol>
            </CRow>
            <CRow className="g-3">
              <CCol md={6}>
                <div className="border rounded p-3 eco-surface">
                  <small className="text-muted">Codigo</small>
                  <div className="fw-bold">{selectedItem.codigo}</div>
                </div>
              </CCol>
              <CCol md={6}>
                <div className="border rounded p-3 eco-surface">
                  <small className="text-muted">Categoria</small>
                  <div className="fw-bold">{selectedItem.categoria}</div>
                </div>
              </CCol>
              <CCol md={6}>
                <div className="border rounded p-3 eco-surface">
                  <small className="text-muted">Ubicacion</small>
                  <div className="fw-bold">{selectedItem.ubicacion}</div>
                </div>
              </CCol>
              <CCol md={6}>
                <div className="border rounded p-3 eco-surface">
                  <small className="text-muted">Departamento</small>
                  <div className="fw-bold">{selectedItem.departamento}</div>
                </div>
              </CCol>
              <CCol md={6}>
                <div className="border rounded p-3 text-center">
                  <small className="text-muted">Valor Compra</small>
                  <div className="fw-bold h5 mb-0">
                    ${selectedItem.valorCompra?.toLocaleString()}
                  </div>
                </div>
              </CCol>
              <CCol md={6}>
                <div className="border rounded p-3 text-center">
                  <small className="text-muted">Valor Actual</small>
                  <div className="fw-bold h5 mb-0 text-success">
                    ${selectedItem.valorActual?.toLocaleString()}
                  </div>
                </div>
              </CCol>
            </CRow>
            <CModalFooter>
              <CButton color="secondary" onClick={onClose}>
                Cerrar
              </CButton>
            </CModalFooter>
          </div>
        )}
      </CModalBody>
    </CModal>
  )
}

export default InventarioModals
