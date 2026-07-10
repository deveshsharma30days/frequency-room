import { ARTISTS } from '../utils/constants'
import PageHero from '../components/PageHero'
import ArtistCard from '../components/ArtistCard'

export default function Artists() {
  return (
    <>
      <PageHero
        label="The Room"
        title={
          <>
            Artists who <span className="text-gradient">record here.</span>
          </>
        }
        description="Rappers, singers, producers, and creators who've made Frequency Room their go-to space."
      />
      <section className="relative py-20 sm:py-28 has-[article:hover]:[&_.artist-backdrop]:opacity-100">
        <div
          className="artist-backdrop pointer-events-none absolute inset-0 z-[1] bg-black/30 opacity-0 backdrop-blur-[3px] transition-opacity duration-500"
          aria-hidden
        />
        <div className="relative z-[2] mx-auto max-w-6xl px-5 sm:px-6">
          <div className="group/grid grid grid-cols-2 gap-4 overflow-visible sm:grid-cols-3 lg:gap-6">
            {ARTISTS.map((a, i) => (
              <ArtistCard key={a.name} {...a} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
