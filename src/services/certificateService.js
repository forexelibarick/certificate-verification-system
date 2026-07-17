import { supabase, supabaseConfigError } from './supabaseClient'

const STORAGE_BUCKET = import.meta.env.VITE_SUPABASE_BUCKET || 'certificates'

const ensureSupabase = () => {
  if (!supabase) {
    throw new Error(supabaseConfigError || 'Supabase is unavailable.')
  }
}

export const getCertificates = async () => {
  ensureSupabase()
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data || []
}

export const getCertificateById = async (certificateId) => {
  ensureSupabase()
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('certificate_id', certificateId)
    .single()

  if (error) throw error
  return data
}

export const createCertificate = async (payload) => {
  ensureSupabase()
  const { data, error } = await supabase.from('certificates').insert([payload]).select().single()

  if (error) throw error
  return data
}

export const updateCertificate = async (id, payload) => {
  ensureSupabase()
  const { data, error } = await supabase.from('certificates').update(payload).eq('id', id).select().single()

  if (error) throw error
  return data
}

export const deleteCertificate = async (id) => {
  ensureSupabase()
  const { error } = await supabase.from('certificates').delete().eq('id', id)
  if (error) throw error
}

export const uploadFileToStorage = async (file, folder = 'certificates') => {
  ensureSupabase()
  const safeName = file.name.replace(/\s+/g, '-')
  const fileName = `${Date.now()}-${safeName}`
  const path = folder ? `${folder}/${fileName}` : fileName
  const { data, error } = await supabase.storage.from(STORAGE_BUCKET).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  })

  if (error) throw error

  const { data: publicData } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(data.path)
  return publicData.publicUrl
}

export const uploadCertificateFile = async (file) => uploadFileToStorage(file, 'certificates')

export const uploadQrCodeFile = async (file, certificateId) => {
  const safeId = certificateId?.trim().replace(/\s+/g, '-') || 'certificate'
  return uploadFileToStorage(file, `qr-codes/${safeId}`)
}
