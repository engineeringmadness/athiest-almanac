interface PortraitProps {
  name: string
  src?: string
}

export default function Portrait({ name, src }: PortraitProps) {
  if (src) {
    return (
      <img
        className="portrait-img"
        src={src}
        alt={`Black and white portrait of ${name}`}
        width={212}
        height={212}
        loading="lazy"
      />
    )
  }

  return (
    <div
      className="portrait-slot"
      role="img"
      aria-label={`Black and white portrait slot for ${name}, image to be supplied`}
    >
      <span>
        [ IMG ]
        <br />
        B&amp;W portrait
      </span>
    </div>
  )
}
