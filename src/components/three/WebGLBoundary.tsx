import { Component, type ReactNode } from "react"

/**
 * True when this browser can create a WebGL context.
 * A failed context is released so the real canvas can still try later.
 */
export const canUseWebGL = () => {
  try {
    const canvas = document.createElement("canvas")
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl")
    if (!gl) return false
    gl.getExtension("WEBGL_lose_context")?.loseContext()
    return true
  } catch {
    return false
  }
}

type BoundaryProps = {
  children: ReactNode
  onFail: () => void
}

type BoundaryState = { failed: boolean }

/**
 * Catches a WebGL renderer that throws while mounting. That error happens
 * above the in-canvas fallback, so without this boundary React unmounts the page.
 */
export class WebGLBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false }

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onFail()
  }

  render() {
    if (this.state.failed) return null
    return this.props.children
  }
}
