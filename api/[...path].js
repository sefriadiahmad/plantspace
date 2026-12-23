import { readFile } from 'node:fs/promises'
import path from 'node:path'

let cachedDb = null

async function getDb() {
  if (cachedDb) return cachedDb
  const dbPath = path.join(process.cwd(), 'db.json')
  const raw = await readFile(dbPath, 'utf-8')
  cachedDb = JSON.parse(raw)
  return cachedDb
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const db = await getDb()
    const urlPath = (req.url || '').split('?')[0]
    const segments = urlPath.replace(/^\/api\/?/, '').split('/').filter(Boolean)

    if (segments.length === 1 && segments[0] === 'products') {
      return res.status(200).json(db.products ?? [])
    }

    if (segments.length === 2 && segments[0] === 'products') {
      const id = decodeURIComponent(segments[1])
      const product = (db.products ?? []).find((item) => item.id === id)
      if (!product) {
        return res.status(404).json({ error: 'Not found' })
      }
      return res.status(200).json(product)
    }

    return res.status(404).json({ error: 'Not found' })
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' })
  }
}
