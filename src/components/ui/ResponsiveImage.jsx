const ASSET_WIDTHS = {
  hero: { main: 1024, small: 560 },
  side: { main: 1024, small: 560 },
  display: { main: 960, small: 520 },
  power: { main: 960, small: 520 },
  office: { main: 900, small: 560 },
  travel: { main: 900, small: 560 },
  gym: { main: 900, small: 560 },
  college: { main: 900, small: 560 },
}

/**
 * Responsive WebP image with a 560/520w mobile candidate and a full-size desktop candidate.
 */
export default function ResponsiveImage({
  name,
  alt,
  sizes = '100vw',
  className = '',
  priority = false,
  width,
  height,
  ...rest
}) {
  const asset = ASSET_WIDTHS[name]
  if (!asset) return null

  return (
    <img
      src={`/images/${name}.webp`}
      srcSet={`/images/${name}-sm.webp ${asset.small}w, /images/${name}.webp ${asset.main}w`}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      {...(priority ? { fetchpriority: 'high' } : {})}
      draggable="false"
      className={className}
      {...rest}
    />
  )
}
