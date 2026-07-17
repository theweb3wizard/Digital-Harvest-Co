export function loadPaddleScript(): Promise<void> {
  return new Promise((resolve) => {
    if (window.Paddle) {
      resolve()
      return
    }
    const script = document.createElement('script')
    script.src = 'https://cdn.paddle.com/paddle/paddle.js'
    script.async = true
    script.onload = () => resolve()
    document.head.appendChild(script)
  })
}
