import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'

export default function ArtistCard({
  name,
  bio,
  image,
  imageClassName = '',
  instagram,
  index = 0,
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group/card relative z-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/grid:scale-[0.92] group-hover/grid:blur-[5px] group-hover/grid:opacity-40 hover:!z-50 hover:!scale-[1.22] hover:!blur-none hover:!opacity-100"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/5 bg-surface shadow-[0_4px_24px_rgba(0,0,0,0.45)] transition-all duration-500 group-hover/card:border-white/20 group-hover/card:shadow-[0_28px_60px_rgba(0,0,0,0.65)]">
        <img
          src={image}
          alt={name}
          className={`h-full w-full object-cover ${imageClassName}`}
          loading="lazy"
        />

        {/* Default label */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 transition-opacity duration-500 group-hover/card:opacity-0">
          <p className="font-display text-base font-semibold leading-tight text-white">{name}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-white/70">Delhi, India</p>
        </div>

        {/* Hover — photo stays fully visible, black fade only at bottom for text */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-end opacity-0 transition-opacity duration-500 group-hover/card:pointer-events-auto group-hover/card:opacity-100">
          <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-black via-black/90 to-transparent" />
          <div className="relative translate-y-4 p-5 transition-transform duration-500 group-hover/card:translate-y-0 sm:p-6">
            <p className="font-display text-lg font-semibold leading-tight text-white sm:text-xl">{name}</p>
            <p className="mt-1 text-sm text-white/65">Delhi, India</p>
            {bio && (
              <p className="mt-3 text-sm leading-relaxed text-white/85">{bio}</p>
            )}
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/20"
            >
              <Instagram size={14} />
              Instagram
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
