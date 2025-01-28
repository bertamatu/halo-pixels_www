import { useEffect } from 'react'

export const useWebSocketCleanup = () => {
  useEffect(() => {
    return () => {
      // Close any WebSocket connections when component unmounts
      if (typeof window !== 'undefined') {
        // Get all active WebSocket connections
        const wsConnections = Array.from(document.querySelectorAll('*'))
          .map(element => element['__websocket'])
          .filter(ws => ws instanceof WebSocket && ws.readyState === WebSocket.OPEN)

        // Properly close each connection
        wsConnections.forEach(ws => {
          ws.close(1000, 'Component unmounting')
        })
      }
    }
  }, [])
} 