// Mermaid diagram click-to-zoom with scroll and drag
export function initMermaidZoom() {
  let overlay: HTMLDivElement | null = null
  let container: HTMLDivElement | null = null
  let scale = 1, tx = 0, ty = 0
  let svgW = 0, svgH = 0  // intrinsic SVG dimensions (from viewBox)
  let dragging = false, startX = 0, startY = 0, startTx = 0, startTy = 0

  function updateTransform() {
    if (container) container.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`
    const el = document.querySelector('.mermaid-zoom-controls .zoom-level')
    if (el) el.textContent = Math.round(scale * 100) + '%'
  }

  function close() {
    if (!overlay) return
    overlay.classList.remove('active')
    setTimeout(() => { overlay?.remove(); overlay = null; container = null }, 200)
  }

  function open(srcSvg: SVGElement) {
    if (overlay) close()
    scale = 1; tx = 0; ty = 0

    // Read intrinsic size from viewBox (Mermaid always sets this)
    const vb = srcSvg.getAttribute('viewBox')
    if (vb) {
      const parts = vb.split(/[\s,]+/).map(Number)
      svgW = parts[2]
      svgH = parts[3]
    } else {
      const r = srcSvg.getBoundingClientRect()
      svgW = r.width
      svgH = r.height
    }

    overlay = document.createElement('div')
    overlay.className = 'mermaid-zoom-overlay'

    const closeBtn = document.createElement('button')
    closeBtn.className = 'mermaid-zoom-close'
    closeBtn.innerHTML = '&times;'
    closeBtn.onclick = (e) => { e.stopPropagation(); close() }

    const controls = document.createElement('div')
    controls.className = 'mermaid-zoom-controls'
    controls.innerHTML = '<button class="zoom-out">−</button><span class="zoom-level">100%</span><button class="zoom-in">+</button><button class="zoom-reset">⟳</button>'
    controls.querySelector('.zoom-in')!.addEventListener('click', (e) => { e.stopPropagation(); scale = Math.min(scale * 1.25, 8); updateTransform() })
    controls.querySelector('.zoom-out')!.addEventListener('click', (e) => { e.stopPropagation(); scale = Math.max(scale / 1.25, 0.25); updateTransform() })
    controls.querySelector('.zoom-reset')!.addEventListener('click', (e) => { e.stopPropagation(); scale = 1; centerContent(); updateTransform() })

    container = document.createElement('div')
    container.className = 'mermaid-zoom-container'
    const clone = srcSvg.cloneNode(true) as SVGElement

    // Set explicit pixel dimensions from viewBox
    clone.setAttribute('width', String(svgW))
    clone.setAttribute('height', String(svgH))
    clone.style.width = svgW + 'px'
    clone.style.height = svgH + 'px'
    clone.style.maxWidth = 'none'
    clone.style.maxHeight = 'none'
    container.appendChild(clone)

    overlay.appendChild(container)
    overlay.appendChild(closeBtn)
    overlay.appendChild(controls)
    document.body.appendChild(overlay)

    // Calculate initial scale to fit viewport
    const scaleX = (window.innerWidth * 0.85) / svgW
    const scaleY = (window.innerHeight * 0.85) / svgH
    scale = Math.min(scaleX, scaleY)
    if (scale < 0.3) scale = 0.3
    if (scale > 3) scale = 3

    centerContent()
    overlay.classList.add('active')
  }

  function centerContent() {
    tx = (window.innerWidth - svgW * scale) / 2
    ty = (window.innerHeight - svgH * scale) / 2
    updateTransform()
  }

  // Click mermaid to open
  document.addEventListener('click', (e) => {
    const target = (e.target as Element).closest('.mermaid') as HTMLElement | null
    if (!target) return
    const svg = target.querySelector('svg')
    if (!svg) return
    e.preventDefault()
    e.stopPropagation()
    open(svg)
  }, true)

  // Scroll to zoom
  document.addEventListener('wheel', (e) => {
    if (!overlay) return
    e.preventDefault()
    const factor = e.deltaY > 0 ? 0.9 : 1.1
    const ns = Math.max(0.1, Math.min(scale * factor, 10))
    tx = e.clientX - (e.clientX - tx) * (ns / scale)
    ty = e.clientY - (e.clientY - ty) * (ns / scale)
    scale = ns
    updateTransform()
  }, { passive: false })

  // Drag
  document.addEventListener('mousedown', (e) => {
    if (!overlay) return
    if ((e.target as Element).closest('.mermaid-zoom-close, .mermaid-zoom-controls')) return
    dragging = true; startX = e.clientX; startY = e.clientY; startTx = tx; startTy = ty
    overlay.classList.add('dragging')
  })
  document.addEventListener('mousemove', (e) => {
    if (!dragging) return
    tx = startTx + (e.clientX - startX)
    ty = startTy + (e.clientY - startY)
    updateTransform()
  })
  document.addEventListener('mouseup', () => {
    if (dragging && overlay) { dragging = false; overlay.classList.remove('dragging') }
  })

  // ESC to close
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay) close() })

  // Hover hints
  function addHints() {
    document.querySelectorAll('.mermaid').forEach((el) => {
      if (el.querySelector('.mermaid-zoom-hint')) return
      el.classList.add('mermaid-wrapper')
      const hint = document.createElement('span')
      hint.className = 'mermaid-zoom-hint'
      hint.textContent = '🔍 点击放大'
      el.appendChild(hint)
    })
  }
  new MutationObserver(addHints).observe(document.body, { childList: true, subtree: true })
  addHints()
}
