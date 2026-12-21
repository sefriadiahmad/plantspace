import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import process from 'node:process'
import { describe, expect, it } from 'vitest'

const ROOT = resolve(process.cwd())

describe('Deployment configuration and documentation', () => {
  it('provides Vercel SPA rewrite fallback in vercel.json', () => {
    const vercelConfig = JSON.parse(readFileSync(resolve(ROOT, 'vercel.json'), 'utf8'))
    expect(vercelConfig.rewrites).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          source: '/(.*)',
          destination: '/index.html',
        }),
      ]),
    )
  })

  it('documents only public VITE_* variables in .env.example', () => {
    const envExample = readFileSync(resolve(ROOT, '.env.example'), 'utf8')
    const lines = envExample
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#'))

    expect(lines).toEqual([
      'VITE_API_BASE_URL=/api',
      'VITE_WHATSAPP_NUMBER=',
    ])
  })

  it('documents local API, production API, CORS, WhatsApp, assets, and demo limitations in README.md', () => {
    const readmePath = resolve(ROOT, 'README.md')
    expect(existsSync(readmePath)).toBe(true)

    const readme = readFileSync(readmePath, 'utf8')
    expect(readme).toContain('npm run api')
    expect(readme).toContain('VITE_API_BASE_URL')
    expect(readme).toContain('VITE_WHATSAPP_NUMBER')
    expect(readme).toContain('CORS')
    expect(readme).toContain('public/images')
    expect(readme.toLowerCase()).toContain('simulasi')
  })

  it('documents the frontend + Node JSON Server split in docs/DEPLOYMENT.md', () => {
    const deployPath = resolve(ROOT, 'docs/DEPLOYMENT.md')
    expect(existsSync(deployPath)).toBe(true)

    const deployDoc = readFileSync(deployPath, 'utf8')
    expect(deployDoc).toContain('VITE_API_BASE_URL=https://')
    expect(deployDoc).toContain('CORS')
    expect(deployDoc).toContain('npm run build')
  })

  it('does not embed literal localhost API URLs in the production bundle', () => {
    const assetsDir = resolve(ROOT, 'dist/assets')
    expect(existsSync(assetsDir)).toBe(true)

    const jsFiles = readdirSync(assetsDir).filter((file) => file.endsWith('.js'))
    expect(jsFiles.length).toBeGreaterThan(0)

    for (const file of jsFiles) {
      const content = readFileSync(resolve(assetsDir, file), 'utf8')
      expect(content).not.toMatch(/https?:\/\/localhost:\d+/)
    }
  })
})
