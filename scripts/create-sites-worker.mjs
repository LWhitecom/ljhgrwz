import { mkdir, writeFile } from "node:fs/promises"
import { join } from "node:path"

const outputDir = join(process.cwd(), "dist", "server")
await mkdir(outputDir, { recursive: true })
await writeFile(join(outputDir, "index.js"), `
export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const hasFileExtension = /\\.[^/]+$/.test(url.pathname)
    if (url.pathname === "/" || !hasFileExtension) {
      url.pathname = "/index.html"
      return env.ASSETS.fetch(new Request(url, request))
    }
    return env.ASSETS.fetch(request)
  }
}
`)
