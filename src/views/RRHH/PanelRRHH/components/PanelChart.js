import React, { useRef, useEffect } from 'react'
import { CCard, CCardBody, CButton, CButtonGroup } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilGraph, cilReload } from '@coreui/icons'
import { CChartLine } from '@coreui/react-chartjs'
import { getStyle } from '@coreui/utils'

const PanelChart = ({ chartData, loading, onRefresh }) => {
  const chartRef = useRef(null)

  useEffect(() => {
    const chart = chartRef.current
    if (!chart || !chartData) return

    chart.options.plugins.legend.labels.color = getStyle('--cui-body-color')
    chart.options.scales.x.ticks.color = getStyle('--cui-body-color')
    chart.options.scales.y.ticks.color = getStyle('--cui-body-color')
    chart.update()
  }, [chartData])

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: 'var(--neutral-800)',
          padding: 20,
          usePointStyle: true,
        },
      },
    },
    scales: {
      x: {
        ticks: { color: 'var(--neutral-600)' },
        grid: { color: 'rgba(0,0,0,0.05)' },
      },
      y: {
        beginAtZero: true,
        ticks: { color: 'var(--neutral-600)', stepSize: 1 },
        grid: { color: 'rgba(0,0,0,0.05)' },
      },
    },
  }

  return (
    <CCard className="eco-card mb-4">
      <CCardBody>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold text-eco d-flex align-items-center mb-0">
            <CIcon icon={cilGraph} className="me-2" />
            Estadísticas de RRHH
          </h5>
          <div className="d-flex gap-2 align-items-center">
            <small className="text-muted me-2">
              {new Date().toLocaleDateString('es-VE', { day: '2-digit', month: 'long', year: 'numeric' })}
            </small>
            <CButton
              color="outline-primary"
              size="sm"
              onClick={onRefresh}
              disabled={loading}
              className="btn-icon-minec"
            >
              <CIcon icon={cilReload} />
            </CButton>
          </div>
        </div>

        <div className="eco-surface rounded-3 p-3" style={{ height: '300px' }}>
          {loading ? (
            <div className="d-flex align-items-center justify-content-center h-100 text-muted">
              <div className="spinner-border text-eco me-2" role="status" style={{ width: '1.2rem', height: '1.2rem' }}>
                <span className="visually-hidden">Cargando...</span>
              </div>
              Cargando estadísticas...
            </div>
          ) : chartData ? (
            <CChartLine type="line" data={chartData} options={chartOptions} ref={chartRef} />
          ) : (
            <div className="d-flex align-items-center justify-content-center h-100 text-muted">
              Sin datos disponibles
            </div>
          )}
        </div>
      </CCardBody>
    </CCard>
  )
}

export default PanelChart
