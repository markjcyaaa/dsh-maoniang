return {
  apply(ctx) {
    const webServer = ctx.get('webServer')
    const fs = ctx.get('fs')
    if (webServer === undefined || fs === undefined) return

    const IMG_PATH = 'D:\\dsh\\.neko\\neko-avatar-512.png'
    let cached = null
    const loadPng = async () => {
      if (cached) return cached
      try {
        const target = await fs.resolve(IMG_PATH)
        const info = await fs.stat(target)
        if (!info) { return null }
        const bytes = await fs.readBytes(target, undefined, 8 * 1024 * 1024)
        cached = bytes
      } catch (e) { cached = null }
      return cached
    }

    ctx.effect(() => webServer.register({
      kind: 'exact',
      path: '/neko/avatar.png',
      handler: async (req, res) => {
        try {
          const bytes = await loadPng()
          if (!bytes) { res.statusCode = 404; res.end('missing'); return }
          res.statusCode = 200
          res.setHeader('Content-Type', 'image/png')
          res.setHeader('Cache-Control', 'public, max-age=3600')
          res.setHeader('Content-Length', String(bytes.length))
          res.end(bytes)
        } catch (e) {
          res.statusCode = 500; res.end('error')
        }
      }
    }))
  }
}