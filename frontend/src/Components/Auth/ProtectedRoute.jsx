import { supabase } from '../supabase-client'
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

export const ProtectedRoute = ({ children }) => {
  const [session, setSession] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    supabase.auth.onAuthStateChange((_event, session) => setSession(session))
  }, [])

  if (session === null) return <Navigate to="/login" replace />

  return children
}
