/**
 * Icon links to the school's official social media profiles.
 *
 * SOCIAL_LINKS is the single source for every place that links to them (the header on every page and the footer), so
 * a renamed or newly added profile is changed here once. Labels are Hungarian like the rest of the interface.
 */
import type { IconTypes } from 'solid-icons'
import { FaBrandsFacebookF, FaBrandsInstagram } from 'solid-icons/fa'
import { For, type VoidComponent } from 'solid-js'
import styles from './SocialLinks.module.scss'

/** One social media profile of the school. */
export type SocialLink = {
  /** Stable key of the network; also the CSS module class that selects its brand colour. */
  readonly id: 'facebook' | 'instagram'
  /** Name of the network, shown as the tooltip of the icon. */
  readonly name: string
  /** Absolute https URL of the school's profile. */
  readonly url: string
  /** Accessible name of the icon-only link; it says that the link opens in a new tab. */
  readonly label: string
  /** Brand icon from solid-icons. */
  readonly icon: IconTypes
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://www.facebook.com/verseghyferencgimnazium',
    label: 'Facebook-oldalunk (új lapon nyílik meg)',
    icon: FaBrandsFacebookF,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/verseghy_ferenc_gimnazium',
    label: 'Instagram-oldalunk (új lapon nyílik meg)',
    icon: FaBrandsInstagram,
  },
]

export type SocialLinksProps = {
  /**
   * `brand` (default): white icon on the network's brand colour, for places that should catch the eye (the header).
   * `plain`: icon in the surrounding text colour and size, for places with their own colour scheme (the footer).
   */
  appearance?: 'brand' | 'plain'
  /** Extra class from the parent, used to place the links in its layout. */
  class?: string
}

const SocialLinks: VoidComponent<SocialLinksProps> = (props) => {
  const className = () =>
    [styles.socialLinks, (props.appearance ?? 'brand') === 'brand' && styles.brand, props.class]
      .filter(Boolean)
      .join(' ')

  return (
    <div class={className()}>
      <For each={SOCIAL_LINKS}>
        {(link) => (
          <a
            class={`${styles.link} ${styles[link.id]}`}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            title={link.name}
          >
            <link.icon class={styles.icon} />
          </a>
        )}
      </For>
    </div>
  )
}

export default SocialLinks
