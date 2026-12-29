const PATHS = {
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z" />,
  person: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5.5" y="5" width="13" height="15.5" rx="2" />
      <path d="M9.5 5V3.5h5V5M9 13l2.2 2.2L15.2 11" />
    </>
  ),
  briefcase: (
    <>
      <rect x="4" y="8" width="16" height="11.5" rx="2" />
      <path d="M9 8V5.5h6V8M4 13h16" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5M12 14.2v2.2" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 8h8M17 8h3M4 16h3M12 16h8" />
      <circle cx="14.5" cy="8" r="2.4" />
      <circle cx="9.5" cy="16" r="2.4" />
    </>
  ),
  sprout: <path d="M12 20.5v-8M12 12.5C12 8.5 9 6 4.5 6c0 4.3 3 6.5 7.5 6.5zM12 10.5c0-3.800 2.800-6.5 7.5-6.5 0 4.5-3 6.5-7.5 6.5z" />,
  phone: <path d="M8.2 4.5H5.6a1.4 1.4 0 0 0-1.4 1.6 16 16 0 0 0 13.7 13.7 1.4 1.4 0 0 0 1.6-1.4v-2.6l-4-1.7-1.7 1.9a12.5 12.5 0 0 1-5.8-5.8l1.9-1.7z" />,
  whatsapp: (
    <>
      <path d="M4 20l1.2-4.2A8.3 8.3 0 1 1 8.3 18.9z" />
      <path d="M9.3 8.2c-.8.8-.7 2.2 1.2 4.1s3.5 2.2 4.3 1.3l.3-.9-1.9-1-.8.8c-1-.4-1.7-1.1-2.1-2.1l.8-.8-.9-1.7z" />
    </>
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.2 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <path d="M16.6 7.4h.01" />
    </>
  ),
  linkedin: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M8 10.5V16M8 7.7h.01M11.5 16v-5.5M11.5 13a2.3 2.3 0 0 1 4.6 0v3" />
    </>
  ),
}

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" className="icon" aria-hidden="true">
      {PATHS[name]}
    </svg>
  )
}

export default Icon
