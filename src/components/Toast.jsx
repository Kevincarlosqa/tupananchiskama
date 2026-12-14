import { Heart } from 'lucide-react'
import { useToastListener } from '../lib/hooks'

export default function Toast() {
  const msg = useToastListener()
  return (
    <div className="toast-wrap" role="status" aria-live="polite">
      {msg && (
        <div className="toast" key={msg.id}>
          <Heart size={16} fill="currentColor" /> {msg.text}
        </div>
      )}
    </div>
  )
}
