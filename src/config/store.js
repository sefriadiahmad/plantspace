export function getStoreConfig(env = import.meta.env) {
  const whatsappNumber = env.VITE_WHATSAPP_NUMBER?.trim() ?? ''

  return {
    apiBaseUrl: env.VITE_API_BASE_URL?.trim() || '/api',
    whatsappNumber,
    isWhatsappConfigured: Boolean(whatsappNumber),
  }
}

export const storeConfig = getStoreConfig()
