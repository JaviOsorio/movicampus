import { Bus } from 'lucide-react'

/** Logotipo de MoviCampus: isotipo + palabra marca. */
export default function BrandMark({ className = '', showText = true }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Bus className="size-6 text-brand-400" strokeWidth={2} aria-hidden="true" />
      {showText && (
        <span className="text-title-m">
          Movi<span className="text-brand-400">Campus</span>
        </span>
      )}
    </span>
  )
}
