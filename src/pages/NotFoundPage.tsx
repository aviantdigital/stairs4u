import { usePageTitle } from "../lib/usePageTitle"
import { PrimaryLink } from "../components/ui/Buttons"
import { PageHero } from "../components/ui/Craft"

export const NotFoundPage = () => {
  usePageTitle("Page not found | Stairs4U")

  return (
    <>
      <PageHero
        compact
        photo="/photos/treads/ash.jpg"
        alt="Ash tread with bold grain lines"
        texture="/textures/wood/ash_veneer_diff.jpg"
        textureAlt="Ash veneer grain"
        eyebrow="Stairs4U"
        title="Page not found"
        lead="That page is not part of this prototype."
      >
        <PrimaryLink to="/" className="w-full justify-between sm:w-auto">
          Back home
        </PrimaryLink>
      </PageHero>
    </>
  )
}
