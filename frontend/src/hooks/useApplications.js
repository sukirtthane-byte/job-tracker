import { useState, useEffect, useCallback } from 'react'
import { applicationService } from '../services/applicationService'

export function useApplications(filters = {}) {
  const [applications, setApplications] = useState([])
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [apps, s] = await Promise.all([
        applicationService.getAll(filters),
        applicationService.getStats(),
      ])
      setApplications(apps)
      setStats(s)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [JSON.stringify(filters)])

  useEffect(() => { fetchAll() }, [fetchAll])

  const create = async (data) => {
    const app = await applicationService.create(data)
    setApplications(prev => [app, ...prev])
    setStats(prev => ({ ...prev, total: (prev.total || 0) + 1, [app.status]: (prev[app.status] || 0) + 1 }))
    return app
  }

  const update = async (id, data) => {
    const updated = await applicationService.update(id, data)
    setApplications(prev => prev.map(a => a.id === id ? updated : a))
    return updated
  }

  const remove = async (id) => {
    const app = applications.find(a => a.id === id)
    await applicationService.delete(id)
    setApplications(prev => prev.filter(a => a.id !== id))
    if (app) {
      setStats(prev => ({
        ...prev,
        total: Math.max(0, (prev.total || 0) - 1),
        [app.status]: Math.max(0, (prev[app.status] || 0) - 1),
      }))
    }
  }

  return { applications, stats, loading, error, create, update, remove, refetch: fetchAll }
}
