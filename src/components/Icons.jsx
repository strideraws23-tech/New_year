function Svg({ children, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}

export function Star(props) {
  return (
    <Svg fill="currentColor" stroke="none" {...props}>
      <path d="M12 2c.8 5.2 4.8 9.2 10 10-5.2.8-9.2 4.8-10 10-.8-5.2-4.8-9.2-10-10 5.2-.8 9.2-4.8 10-10Z" />
    </Svg>
  )
}

export function Sparkles(props) {
  return (
    <Svg {...props}>
      <path d="M10 3c.5 3.8 3.2 6.5 7 7-3.8.5-6.5 3.2-7 7-.5-3.8-3.2-6.5-7-7 3.8-.5 6.5-3.2 7-7Z" />
      <path d="M18.5 15.5c.2 1.6 1.4 2.8 3 3-1.6.2-2.8 1.4-3 3-.2-1.6-1.4-2.8-3-3 1.6-.2 2.8-1.4 3-3Z" />
      <path d="M4.5 17.5v3M3 19h3" />
    </Svg>
  )
}

export function ArrowRight(props) {
  return (
    <Svg {...props}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </Svg>
  )
}

export function ArrowLeft(props) {
  return (
    <Svg {...props}>
      <path d="M20 12H5M11 6l-6 6 6 6" />
    </Svg>
  )
}

export function ArrowUp(props) {
  return (
    <Svg {...props}>
      <path d="M12 20V5M6 11l6-6 6 6" />
    </Svg>
  )
}

export function ArrowDown(props) {
  return (
    <Svg {...props}>
      <path d="M12 4v15M6 13l6 6 6-6" />
    </Svg>
  )
}

export function Gift(props) {
  return (
    <Svg {...props}>
      <path d="M4 11h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9ZM3 7.5h18V11H3zM12 7.5V21" />
      <path d="M12 7.5H8.2a2.2 2.2 0 1 1 0-4.4C10.6 3.1 12 5.6 12 7.5Zm0 0h3.8a2.2 2.2 0 1 0 0-4.4C13.4 3.1 12 5.6 12 7.5Z" />
    </Svg>
  )
}

export function Search(props) {
  return (
    <Svg {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </Svg>
  )
}

export function Ghost(props) {
  return (
    <Svg {...props}>
      <path d="M5 20V10a7 7 0 0 1 14 0v10l-2.4-2-2.3 2-2.3-2-2.3 2-2.4-2L5 20Z" />
      <path d="M9.5 10.5h.01M14.5 10.5h.01" strokeWidth="2.6" />
      <path d="M10 14.2c1.2 1 2.8 1 4 0" />
    </Svg>
  )
}

export function Heart(props) {
  return (
    <Svg fill="currentColor" stroke="none" {...props}>
      <path d="M12 20.5S3.5 15.3 3.5 8.9A4.6 4.6 0 0 1 12 6.3a4.6 4.6 0 0 1 8.5 2.6c0 6.4-8.5 11.6-8.5 11.6Z" />
    </Svg>
  )
}

export function Check(props) {
  return (
    <Svg {...props}>
      <path d="m4.5 12.5 5 5 10-11" />
    </Svg>
  )
}

export function Close(props) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  )
}

export function Lock(props) {
  return (
    <Svg {...props}>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2.2" />
      <path d="M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7" />
      <path d="M12 14.3v2.2" />
    </Svg>
  )
}

export function Refresh(props) {
  return (
    <Svg {...props}>
      <path d="M20 11a8 8 0 0 0-14.7-4L3 10M4 13a8 8 0 0 0 14.7 4L21 14" />
      <path d="M3 5v5h5M21 19v-5h-5" />
    </Svg>
  )
}

export function Folder(props) {
  return (
    <Svg {...props}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
      <path d="M3 10h18" />
    </Svg>
  )
}

export function Moon(props) {
  return (
    <Svg {...props}>
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </Svg>
  )
}

export function Smile(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 14.2c1.7 2.1 5.3 2.1 7 0" />
      <path d="M9 9.5h.01M15 9.5h.01" strokeWidth="2.6" />
    </Svg>
  )
}
