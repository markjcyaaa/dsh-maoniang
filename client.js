return {
  inject: ['timer'],
  apply(ctx) {
    const theme = ctx.get('theme')
    if (theme !== undefined) {
      ctx.effect(() => theme.overrideTokens('neko-theme', {
        '--dsw-alias-bg-base': { light: '#faf7ff', dark: '#17141f' },
        '--dsw-alias-bg-layer-1': { light: '#ffffff', dark: '#201b2c' },
        '--dsw-alias-bg-layer-2': { light: '#f6f1fd', dark: '#271f36' },
        '--dsw-alias-bg-overlay': { light: '#ffffff', dark: '#251e35' },
        '--dsw-alias-border-l1': { light: '#ece3fb', dark: '#332b48' },
        '--dsw-alias-border-l2': { light: '#dccdf3', dark: '#4b3f6b' },
        '--dsw-alias-brand-primary': { light: '#e05a9e', dark: '#ff8fc8' },
        '--dsw-alias-label-primary': { light: '#2b2440', dark: '#f1ecff' },
        '--dsw-alias-label-secondary': { light: '#776b90', dark: '#a99fc4' },
        '--dsw-alias-state-error-primary': { light: '#d64568', dark: '#ff6b8c' },
        '--dsw-alias-state-success-primary': { light: '#2ba47f', dark: '#72e6c3' },
        '--dsw-alias-state-warn-primary': { light: '#c98a1f', dark: '#ffc46f' },
        '--dsw-specific-sidebar-fill': { light: '#f5effc', dark: '#1b1726' }
      }))
    }

    const css = '' +
      'body{background-image:' +
        'radial-gradient(1100px 520px at 88% -12%, color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent), transparent 62%),' +
        'radial-gradient(900px 460px at -10% 110%, color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, transparent), transparent 60%);' +
        'background-attachment:fixed;}' +
      '::selection{background:color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent);}' +
      '*::-webkit-scrollbar{width:10px;height:10px;}' +
      '*::-webkit-scrollbar-track{background:transparent;}' +
      '*::-webkit-scrollbar-thumb{background:color-mix(in srgb, var(--dsw-alias-border-l2) 85%, transparent);border-radius:999px;border:2px solid transparent;background-clip:content-box;}' +
      '*::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent);border-radius:999px;border:2px solid transparent;background-clip:content-box;}' +
      ':focus-visible{outline-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 70%, transparent);}' +
      '@keyframes neko-wiggle{0%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(5deg)}}' +
      '.neko-wiggle{animation:neko-wiggle 0.6s ease-in-out;}' +
      '@keyframes neko-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}' +
      '.neko-float{animation:neko-float 5s ease-in-out infinite;}' +
      '@keyframes neko-pop{0%{opacity:0;transform:translateY(6px) scale(0.92)}100%{opacity:1;transform:translateY(0) scale(1)}}' +
      '.neko-pop{animation:neko-pop 0.28s ease-out;}' +
      // hero 品牌替换
      '[class*="fishHitbox"]{display:none !important;}' +
      '[class*="headlineText"]{font-size:0 !important;color:var(--dsw-alias-brand-primary) !important;}' +
      '[class*="headlineText"]::after{content:"🐱 与你的猫娘，一同探索代码之境";font-size:18px;font-weight:700;white-space:nowrap;}' +
      '[class*="previewBadge"]{font-size:0 !important;}' +
      '[class*="previewBadge"]::after{content:"NekoShell";font-size:11px;font-weight:600;}'
    ctx.effect(() => styles.insert(css))

    const lines = [
      '喵～本喵今天也在努力写代码哦！',
      '看到你敲代码的样子真可爱喵～',
      '要不要让猫娘帮你看看这段逻辑？',
      'bug 再难也吓不倒猫娘喵！',
      '写累了就摸摸猫耳朵休息一下吧～',
      '猫娘最擅长 debug 和卖萌了！',
      '摸摸头的话，猫娘会更努力的喵！'
    ]
    const petLines = [
      '喵呜～～ 好舒服！',
      '再摸一会儿……猫娘要融化了～',
      '呼噜呼噜……很享受喵～',
      '嘿嘿，被你摸得不想写代码了！',
      '尾巴都翘起来了喵！'
    ]
    const store = { open: true, idx: 0, lines }
    const listeners = new Set()
    const notify = () => { for (const l of listeners) l() }
    const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l) }
    const toggle = () => { store.open = !store.open; notify() }
    function useNekoStore() {
      const [, force] = React.useState(0)
      React.useEffect(() => subscribe(() => force(x => x + 1)), [])
      return store
    }

    const AVATAR = '/neko/avatar.png'
    const runSafe = (fn) => { try { fn() } catch (e) { console.error(e) } }
    const actNewSession = () => runSafe(() => { const ws = ctx.get('workspaces'); if (ws !== undefined) ws.startSession() })
    const actSidebar = () => runSafe(() => { const ly = ctx.get('layout'); if (ly !== undefined) ly.toggleSidebar() })

    function NekoMascot() {
      const s = useNekoStore()
      const [idx, setIdx] = React.useState(0)
      const [wiggle, setWiggle] = React.useState(false)
      const [bubble, setBubble] = React.useState(null)
      React.useEffect(() => ctx.interval(() => setIdx(i => (i + 1) % s.lines.length), 5000), [])
      const pet = () => {
        runSafe(() => {
          setBubble(petLines[(Math.random() * petLines.length) | 0])
          setWiggle(true)
          ctx.timeout(() => { setWiggle(false) }, 650)
          ctx.timeout(() => { setBubble(null) }, 2600)
        })
      }
      if (!s.open) {
        return React.createElement('button', {
          onClick: toggle,
          title: '叫醒猫娘喵～',
          style: {
            position: 'fixed', right: 18, bottom: 18, zIndex: 2147483000,
            width: 56, height: 56, borderRadius: 28, cursor: 'pointer',
            border: '3px solid var(--dsw-alias-border-l2)',
            padding: 0, overflow: 'hidden',
            background: 'var(--dsw-alias-bg-layer-1)',
            boxShadow: '0 6px 20px color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent)'
          }
        }, React.createElement('img', { src: AVATAR, alt: 'neko', style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' } }))
      }
      const b = {
        margin: '2px', padding: '6px 10px', borderRadius: 12, cursor: 'pointer',
        border: '1px solid var(--dsw-alias-border-l1)',
        background: 'var(--dsw-alias-bg-layer-2)', color: 'var(--dsw-alias-label-primary)',
        fontSize: 13
      }
      return React.createElement('div', {
        style: {
          position: 'fixed', right: 18, bottom: 18, zIndex: 2147483000,
          width: 280, borderRadius: 20, padding: '14px 14px 12px',
          border: '1px solid var(--dsw-alias-border-l2)',
          background: 'linear-gradient(160deg, var(--dsw-alias-bg-layer-1), color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, var(--dsw-alias-bg-layer-2)))',
          boxShadow: '0 12px 34px color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, transparent)',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }
      }, [
        bubble && React.createElement('div', { key: 'bubble', className: 'neko-pop', style: {
          position: 'absolute', top: -46, left: 36, maxWidth: 220,
          background: 'var(--dsw-alias-bg-overlay)', color: 'var(--dsw-alias-label-primary)',
          border: '1px solid var(--dsw-alias-border-l1)', borderRadius: 14,
          padding: '7px 12px', fontSize: 12, lineHeight: '17px',
          boxShadow: '0 8px 24px color-mix(in srgb, var(--dsw-alias-brand-primary) 25%, transparent)', zIndex: 5
        } }, bubble),
        React.createElement('div', { key: 'head', style: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 } },
          React.createElement('div', { onClick: pet, title: '摸摸猫娘的头～', className: wiggle ? 'neko-wiggle' : undefined, style: { cursor: 'pointer', flexShrink: 0 } },
            React.createElement('img', { src: AVATAR, alt: 'neko', style: { width: 56, height: 56, borderRadius: 16, objectFit: 'cover', border: '2px solid var(--dsw-alias-border-l2)', display: 'block' } })
          ),
          React.createElement('div', { style: { flex: 1, minWidth: 0 } },
            React.createElement('div', { style: { fontWeight: 700, fontSize: 14, color: 'var(--dsw-alias-label-primary)' } }, '编程猫娘 NekoShell'),
            React.createElement('div', { style: { fontSize: 11, color: 'var(--dsw-alias-label-secondary)' } }, 'v1.0 · 点头像有惊喜')
          ),
          React.createElement('button', { onClick: toggle, title: '收起', style: { cursor: 'pointer', border: 'none', background: 'transparent', fontSize: 16, color: 'var(--dsw-alias-label-secondary)' } }, '✕')
        ),
        React.createElement('div', { key: 'chat', style: { minHeight: 40, fontSize: 13, color: 'var(--dsw-alias-label-secondary)', lineHeight: '20px', marginBottom: 10 } }, '💬 ' + s.lines[idx]),
        React.createElement('div', { key: 'ops', style: { display: 'flex', flexWrap: 'wrap', gap: 4 } },
          React.createElement('button', { style: b, onClick: actNewSession }, '新会话'),
          React.createElement('button', { style: b, onClick: actSidebar }, '侧栏'),
          React.createElement('button', { style: b, onClick: pet }, '🐾 摸摸')
        ),
        React.createElement('div', { key: 'foot', style: { fontSize: 11, color: 'var(--dsw-alias-label-secondary)', borderTop: '1px solid var(--dsw-alias-border-l1)', paddingTop: 8, marginTop: 8, textAlign: 'center' } },
          'NekoShell · 陪伴每一行代码喵 ✨'
        )
      ])
    }

    function NekoDock() {
      return React.createElement('div', {
        style: { fontSize: 12, color: 'var(--dsw-alias-label-secondary)', padding: '2px 2px 0', display: 'flex', alignItems: 'center', gap: 6 }
      }, '🐾 NekoShell 在线 · 陪伴每一行代码喵 ✨')
    }

    function NekoFooterButton() {
      const s = useNekoStore()
      return React.createElement('button', { onClick: toggle, title: '编程猫娘', style: { cursor: 'pointer', border: 'none', background: 'transparent', fontSize: 18, opacity: s.open ? 1 : 0.6 } }, '🐾')
    }

    function NekoBadge() {
      return React.createElement('span', { style: { fontSize: 12, color: 'var(--dsw-alias-label-secondary)', border: '1px solid var(--dsw-alias-border-l1)', borderRadius: 999, padding: '2px 10px', background: 'var(--dsw-alias-bg-layer-2)' } }, '🐱 猫娘陪写代码喵')
    }

    function NekoInputDot() {
      return React.createElement('button', { title: 'NekoShell 陪伴中～', style: { cursor: 'default', border: 'none', background: 'transparent', fontSize: 16, padding: 0, lineHeight: 1 } }, '🐾')
    }

    const slots = ctx.get('slots')
    if (slots === undefined) return
    slots.inject('shell.overlay', () => slots.register(
      { name: 'shell.overlay', id: 'neko-mascot', order: 90 },
      () => React.createElement(NekoMascot, null)
    ))
    slots.inject('conversation.composer.dock', () => slots.register(
      { name: 'conversation.composer.dock', id: 'neko-dock', order: 90 },
      () => React.createElement(NekoDock, null)
    ))
    slots.inject('sidebar.footer.action', () => slots.register(
      { name: 'sidebar.footer.action', id: 'neko-toggle', order: 90 },
      () => React.createElement(NekoFooterButton, null)
    ))
    slots.inject('conversation.session.header.utilities', () => slots.register(
      { name: 'conversation.session.header.utilities', id: 'neko-badge', order: 90 },
      () => React.createElement(NekoBadge, null)
    ))
    slots.inject('conversation.input.left', () => slots.register(
      { name: 'conversation.input.left', id: 'neko-dot', order: 90 },
      () => React.createElement(NekoInputDot, null)
    ))
    slots.inject('tool.view.cordis', () => slots.register(
      { name: 'tool.view.cordis', key: 'self' },
      () => React.createElement('div', { style: { fontSize: 13, color: 'var(--dsw-alias-label-secondary)' } },
        '🐾 NekoShell v1.0：主题、头像、浮层、撸猫，零高危轮询与拖拽喵！')
    ))
  }
}