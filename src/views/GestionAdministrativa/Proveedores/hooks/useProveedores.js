import { useState, useEffect, useMemo, useCallback } from 'react'
import { DATOS_INICIALES_PROVEEDORES } from '../constants/proveedoresConstants'
import { proveedoresService } from '../services/proveedoresService'

const useProveedores = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [modalMode, setModalMode] = useState('create')
  const [proveedorEditando, setProveedorEditando] = useState(null)

  const [filtros, setFiltros] = useState({
    busqueda: '',
    estado: '',
    categoria: '',
  })

  const [proveedores, setProveedores] = useState([])
  const [formData, setFormData] = useState({
    nombre: '',
    rif: '',
    contacto: '',
    telefono: '',
    email: '',
    direccion: '',
    categoria: '',
    estado: 'Activo',
  })

  useEffect(() => {
    const res = proveedoresService.obtenerProveedores()
    if (res.success) {
      setProveedores(res.data.length > 0 ? res.data : DATOS_INICIALES_PROVEEDORES)
    } else {
      setProveedores(DATOS_INICIALES_PROVEEDORES)
    }
  }, [])

  useEffect(() => {
    if (proveedores.length > 0) {
      localStorage.setItem('proveedoresMinisterio', JSON.stringify(proveedores))
    }
  }, [proveedores])

  const proveedoresFiltrados = useMemo(() => {
    return proveedores.filter((prov) => {
      const matchBusqueda =
        !filtros.busqueda ||
        prov.nombre.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
        prov.rif.toLowerCase().includes(filtros.busqueda.toLowerCase()) ||
        (prov.contacto && prov.contacto.toLowerCase().includes(filtros.busqueda.toLowerCase()))

      const matchEstado = !filtros.estado || prov.estado === filtros.estado
      const matchCategoria = !filtros.categoria || prov.categoria === filtros.categoria

      return matchBusqueda && matchEstado && matchCategoria
    })
  }, [proveedores, filtros])

  const estadisticas = useMemo(() => {
    const total = proveedores.length
    const activos = proveedores.filter((p) => p.estado === 'Activo').length
    const inactivos = proveedores.filter((p) => p.estado === 'Inactivo').length
    const suspendidos = proveedores.filter((p) => p.estado === 'Suspendido').length
    return { total, activos, inactivos, suspendidos }
  }, [proveedores])

  const abrirModalCrear = useCallback(() => {
    setModalMode('create')
    setProveedorEditando(null)
    setFormData({
      nombre: '',
      rif: '',
      contacto: '',
      telefono: '',
      email: '',
      direccion: '',
      categoria: '',
      estado: 'Activo',
    })
    setShowModal(true)
  }, [])

  const abrirModalEditar = useCallback((prov) => {
    setModalMode('edit')
    setProveedorEditando(prov)
    setFormData({
      nombre: prov.nombre || '',
      rif: prov.rif || '',
      contacto: prov.contacto || '',
      telefono: prov.telefono || '',
      email: prov.email || '',
      direccion: prov.direccion || '',
      categoria: prov.categoria || '',
      estado: prov.estado || 'Activo',
    })
    setShowModal(true)
  }, [])

  const cerrarModal = useCallback(() => {
    setShowModal(false)
    setProveedorEditando(null)
    setError(null)
  }, [])

  const handleFiltroChange = useCallback((campo, valor) => {
    setFiltros((prev) => ({ ...prev, [campo]: valor }))
  }, [])

  const limpiarFiltros = useCallback(() => {
    setFiltros({ busqueda: '', estado: '', categoria: '' })
  }, [])

  const handleInputChange = useCallback(
    (campo, valor) => {
      setFormData((prev) => ({ ...prev, [campo]: valor }))
      if (error && error[campo]) {
        setError((prev) => ({ ...prev, [campo]: '' }))
      }
    },
    [error],
  )

  const validarCampo = useCallback(
    (campo) => {
      const valor = formData[campo]
      const nuevoError = {}

      switch (campo) {
        case 'nombre':
          if (!valor?.trim()) nuevoError.nombre = 'El nombre es obligatorio'
          else if (valor.trim().length < 3) nuevoError.nombre = 'El nombre debe tener al menos 3 caracteres'
          else if (valor.length > 100) nuevoError.nombre = 'El nombre no puede exceder 100 caracteres'
          else if (/[<>{}[\]|\\]/.test(valor)) nuevoError.nombre = 'El nombre contiene caracteres no permitidos'
          break
        case 'rif':
          if (!valor?.trim()) nuevoError.rif = 'El RIF es obligatorio'
          else if (!/^[JGVEPjgvep]-\d{5,10}-\d$/.test(valor))
            nuevoError.rif = 'Formato RIF inválido (Ej: J-30123456-7)'
          else {
            const dupe = proveedores.find((p) => p.rif === valor && p.id !== proveedorEditando?.id)
            if (dupe) nuevoError.rif = 'Ya existe un proveedor con ese RIF'
          }
          break
        case 'email':
          if (valor && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor))
            nuevoError.email = 'Email inválido'
          break
        case 'telefono':
          if (valor && !/^\+?58\s?\d{3}-\d{7}$/.test(valor.replace(/[\s()]/g, '')) && !/^\d{11}$/.test(valor.replace(/[\s()-]/g, '')))
            nuevoError.telefono = 'Formato: 0412-1234567 o +58 412-1234567'
          break
        case 'contacto':
          if (valor && valor.trim().length < 3) nuevoError.contacto = 'Mínimo 3 caracteres'
          else if (valor && valor.length > 80) nuevoError.contacto = 'Máximo 80 caracteres'
          break
        case 'direccion':
          if (valor && valor.trim().length < 10) nuevoError.direccion = 'Dirección muy corta (mín. 10 caracteres)'
          else if (valor && valor.length > 200) nuevoError.direccion = 'Dirección muy larga (máx. 200 caracteres)'
          break
        case 'categoria':
          if (!valor) nuevoError.categoria = 'Seleccione una categoría'
          break
      }

      setError((prev) => ({
        ...prev,
        [campo]: nuevoError[campo] || '',
      }))
    },
    [formData, proveedores, proveedorEditando],
  )

  const handleBlur = useCallback(
    (campo) => {
      validarCampo(campo)
    },
    [validarCampo],
  )

  const validarFormulario = useCallback(() => {
    const nuevosErrores = {}

    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio'
    } else if (formData.nombre.trim().length < 3) {
      nuevosErrores.nombre = 'El nombre debe tener al menos 3 caracteres'
    } else if (formData.nombre.length > 100) {
      nuevosErrores.nombre = 'El nombre no puede exceder 100 caracteres'
    } else if (/[<>{}[\]|\\]/.test(formData.nombre)) {
      nuevosErrores.nombre = 'El nombre contiene caracteres no permitidos'
    }

    if (!formData.rif.trim()) {
      nuevosErrores.rif = 'El RIF es obligatorio'
    } else if (!/^[JGVEPjgvep]-\d{5,10}-\d$/.test(formData.rif)) {
      nuevosErrores.rif = 'Formato RIF inválido (Ej: J-30123456-7)'
    } else {
      const rifDuplicado = proveedores.find(
        (p) => p.rif === formData.rif && p.id !== proveedorEditando?.id,
      )
      if (rifDuplicado) {
        nuevosErrores.rif = 'Ya existe un proveedor con ese RIF'
      }
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nuevosErrores.email = 'Email inválido'
    }

    if (formData.telefono) {
      const telLimpio = formData.telefono.replace(/[\s()]/g, '')
      if (!/^\+?58\d{10}$/.test(telLimpio) && !/^\d{11}$/.test(formData.telefono.replace(/[\s()-]/g, ''))) {
        nuevosErrores.telefono = 'Formato: 0412-1234567 o +58 412-1234567'
      }
    }

    if (formData.contacto && formData.contacto.trim().length < 3) {
      nuevosErrores.contacto = 'El contacto debe tener al menos 3 caracteres'
    }

    if (formData.direccion && formData.direccion.trim().length < 10) {
      nuevosErrores.direccion = 'Dirección muy corta (mín. 10 caracteres)'
    } else if (formData.direccion && formData.direccion.length > 200) {
      nuevosErrores.direccion = 'Dirección muy larga (máx. 200 caracteres)'
    }

    if (!formData.categoria) {
      nuevosErrores.categoria = 'Seleccione una categoría'
    }

    setError(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }, [formData, proveedores, proveedorEditando])

  const agregarProveedor = useCallback(
    (datos) => {
      const nuevoProveedor = {
        id: proveedores.length > 0 ? Math.max(...proveedores.map((p) => p.id)) + 1 : 1,
        ...datos,
        rating: 4.0,
      }
      setProveedores((prev) => [...prev, nuevoProveedor])
      return nuevoProveedor
    },
    [proveedores],
  )

  const editarProveedor = useCallback((id, datos) => {
    setProveedores((prev) => prev.map((p) => (p.id === id ? { ...p, ...datos } : p)))
  }, [])

  const eliminarProveedor = useCallback((id) => {
    const resultado = proveedoresService.eliminarProveedor(id)
    if (!resultado.success) {
      return resultado
    }
    setProveedores((prev) => prev.filter((p) => p.id !== id))
    return { success: true }
  }, [])

  const exportarCSV = useCallback(() => {
    const headers = ['Nombre', 'RIF', 'Contacto', 'Teléfono', 'Email', 'Categoría', 'Estado']
    const rows = proveedoresFiltrados.map((p) => [
      p.nombre,
      p.rif,
      p.contacto || '',
      p.telefono || '',
      p.email || '',
      p.categoria || '',
      p.estado,
    ])

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `proveedores_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
  }, [proveedoresFiltrados])

  return {
    loading,
    error,
    showModal,
    modalMode,
    proveedorEditando,
    filtros,
    proveedores: proveedoresFiltrados,
    todosProveedores: proveedores,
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
  }
}

export default useProveedores
