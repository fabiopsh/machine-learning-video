// DuoML — Custom Flat-Vector Duolingo-Style SVG Icon Library (zero OS emoji)
(function () {
  const ICONS = {
    path: `
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 6.5L10.5 4L17.5 7L24 4.5V21.5L17.5 24L10.5 21L4 23.5V6.5Z" fill="#58CC02" stroke="#3F9600" stroke-width="2" stroke-linejoin="round"/>
        <path d="M10.5 4V21M17.5 7V24" stroke="#E8FFD4" stroke-width="2" stroke-linecap="round"/>
        <circle cx="14" cy="14" r="2.6" fill="#FFC800" stroke="#3F9600" stroke-width="1.5"/>
      </svg>`,
    exams: `
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 5L26 11L14 17L2 11L14 5Z" fill="#1CB0F6" stroke="#147FB3" stroke-width="2" stroke-linejoin="round"/>
        <path d="M7 13.5V19.5C7 21.5 10.1 23 14 23C17.9 23 21 21.5 21 19.5V13.5" fill="#1899D6" stroke="#147FB3" stroke-width="2" stroke-linecap="round"/>
        <path d="M23.5 12.2V19.5" stroke="#FFC800" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="23.5" cy="20.5" r="2" fill="#FFC800"/>
      </svg>`,
    practice: `
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="14" cy="14" r="10.5" fill="#FF4B4B" stroke="#C92A2A" stroke-width="2"/>
        <circle cx="14" cy="14" r="6.5" fill="#FFFFFF"/>
        <circle cx="14" cy="14" r="3" fill="#FF4B4B"/>
      </svg>`,
    shop: `
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 11H23L21.5 23.5C21.3 24.4 20.5 25 19.6 25H8.4C7.5 25 6.7 24.4 6.5 23.5L5 11Z" fill="#CE82FF" stroke="#8E44CC" stroke-width="2" stroke-linejoin="round"/>
        <path d="M9.5 11V8C9.5 5.5 11.5 3.5 14 3.5C16.5 3.5 18.5 5.5 18.5 8V11" stroke="#8E44CC" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M14 14.5L17.2 17.7L14 21L10.8 17.7L14 14.5Z" fill="#FFC800"/>
      </svg>`,
    profile: `
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 5H20V12.5C20 15.8 17.3 18.5 14 18.5C10.7 18.5 8 15.8 8 12.5V5Z" fill="#FFC800" stroke="#C99600" stroke-width="2" stroke-linejoin="round"/>
        <path d="M8 7.5H4.5C4.5 11 6 13 8 13M20 7.5H23.5C23.5 11 22 13 20 13" stroke="#C99600" stroke-width="2" stroke-linecap="round"/>
        <path d="M14 18.5V22.5M9.5 23.5H18.5" stroke="#C99600" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,
    flame: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.6 2.3C12.6 2.3 18.8 6.8 18.8 13.4C18.8 17.5 15.8 21 12 21C8.2 21 5.2 17.5 5.2 13.4C5.2 10.6 6.8 8.3 8.2 6.8C8.1 8.8 9.2 10.1 10.2 10.5C9.5 7.4 10.9 4.2 12.6 2.3Z" fill="#FF9600" stroke="#D97200" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M12 11.2C12 11.2 15 13.5 15 16.4C15 18.2 13.7 19.6 12 19.6C10.3 19.6 9 18.2 9 16.4C9 14.5 10.4 12.6 12 11.2Z" fill="#FFC800"/>
      </svg>`,
    gem: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="7,4 17,4 21,9.5 12,20.5 3,9.5" fill="#1CB0F6" stroke="#137BB0" stroke-width="1.6" stroke-linejoin="round"/>
        <polygon points="7,4 17,4 15,9.5 9,9.5" fill="#7CE0FF"/>
        <polygon points="9,9.5 15,9.5 12,20.5" fill="#3CC5FF"/>
      </svg>`,
    bolt: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.8 2.5L5.2 13.2H11.5L10.2 21.5L18.8 10.8H12.5L13.8 2.5Z" fill="#FFC800" stroke="#C99600" stroke-width="1.6" stroke-linejoin="round"/>
      </svg>`,
    freeze: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="#84DCFF" stroke="#1899D6" stroke-width="1.8"/>
        <path d="M12 6.5V17.5M6.5 12H17.5M8.2 8.2L15.8 15.8M15.8 8.2L8.2 15.8" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
    star: `
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 3.5L17.2 10.2L24.5 11.2L19.2 16.3L20.5 23.5L14 20L7.5 23.5L8.8 16.3L3.5 11.2L10.8 10.2L14 3.5Z" fill="currentColor" stroke="rgba(0,0,0,0.18)" stroke-width="1.4" stroke-linejoin="round"/>
      </svg>`,
    blocks: `
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="5" width="9" height="9" rx="2.5" fill="currentColor"/>
        <rect x="15" y="5" width="9" height="9" rx="2.5" fill="currentColor" opacity="0.72"/>
        <rect x="4" y="16" width="9" height="7.5" rx="2.5" fill="currentColor" opacity="0.72"/>
        <rect x="15" y="16" width="9" height="7.5" rx="2.5" fill="currentColor"/>
      </svg>`,
    shield: `
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 3.5L23 7V13.5C23 19 19.1 22.8 14 24.5C8.9 22.8 5 19 5 13.5V7L14 3.5Z" fill="currentColor"/>
        <path d="M14 9V15.5M14 19H14.02" stroke="rgba(0,0,0,0.38)" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`,
    chest: `
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="11" width="20" height="12" rx="3" fill="#B86B14" stroke="#6E3D06" stroke-width="1.8"/>
        <path d="M4 11C4 7.5 7 6 14 6C21 6 24 7.5 24 11H4Z" fill="#D98829" stroke="#6E3D06" stroke-width="1.8" stroke-linejoin="round"/>
        <rect x="11.5" y="10.5" width="5" height="6" rx="1.4" fill="#FFC800" stroke="#6E3D06" stroke-width="1.5"/>
      </svg>`,
    trophy: `
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.5 5.5H19.5V12.5C19.5 15.6 17 18 14 18C11 18 8.5 15.6 8.5 12.5V5.5Z" fill="currentColor"/>
        <path d="M8.5 7.5H5C5 11 6.5 13 8.5 13M19.5 7.5H23C23 11 21.5 13 19.5 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M14 18V22M10 22.5H18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,
    crown: `
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.5 20.5L6.5 9L11.5 14L14 7.5L16.5 14L21.5 9L23.5 20.5H4.5Z" fill="#FFC800" stroke="#B58200" stroke-width="1.8" stroke-linejoin="round"/>
        <rect x="5.5" y="20.5" width="17" height="3" rx="1.5" fill="#E5A200"/>
      </svg>`,
    check: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 12.5L9.8 17.3L19.5 7.2" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    cross: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`,
    book: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 5.5C4 4.7 4.7 4 5.5 4H10.5C11.3 4 12 4.7 12 5.5V19.5C12 18.7 11.3 18 10.5 18H5.5C4.7 18 4 17.3 4 16.5V5.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
        <path d="M20 5.5C20 4.7 19.3 4 18.5 4H13.5C12.7 4 12 4.7 12 5.5V19.5C12 18.7 12.7 18 13.5 18H18.5C19.3 18 20 17.3 20 16.5V5.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      </svg>`,
    rocket: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.5 4.5C17.8 4.2 19.8 4.5 19.8 4.5C19.8 4.5 20.1 6.5 19.8 9.8C19.4 13.1 16.3 15.8 13.3 17.4L9.2 13.3C10.8 10.3 13.5 7.2 14.5 4.5Z" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
        <path d="M9.2 13.3L6 13.8L8.2 17.8L11.2 19.5L13.3 17.4" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="15.2" cy="9.2" r="1.6" fill="currentColor"/>
      </svg>`,
    sun: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="4.5" fill="#FFC800" stroke="#D99B00" stroke-width="1.8"/>
        <path d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5M5.3 5.3L7.1 7.1M16.9 16.9L18.7 18.7M18.7 5.3L16.9 7.1M7.1 16.9L5.3 18.7" stroke="#D99B00" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
    moon: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5A7.8 7.8 0 1 0 19.5 14.2Z" fill="#7B61FF" stroke="#5A3FE0" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>`,
    volumeOn: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.5 9.5H8.5L13.5 5.2V18.8L8.5 14.5H4.5V9.5Z" fill="#1CB0F6" stroke="#137BB0" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M16.5 9C17.8 10.5 17.8 13.5 16.5 15M19.2 6.8C21.6 9.6 21.6 14.4 19.2 17.2" stroke="#1CB0F6" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
    volumeOff: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.5 9.5H8.5L13.5 5.2V18.8L8.5 14.5H4.5V9.5Z" fill="#AFAFAF" stroke="#777777" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M16.5 9.5L21 14.5M21 9.5L16.5 14.5" stroke="#FF4B4B" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,
    clock: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2.2"/>
        <path d="M12 7.5V12.2L15.2 14.2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,
    bulb: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 17.5H15M10 20.5H14M12 3.5C8.5 3.5 6 6.1 6 9.3C6 11.4 7.2 13 8.5 14.2C9.1 14.8 9.4 15.5 9.5 16.2H14.5C14.6 15.5 14.9 14.8 15.5 14.2C16.8 13 18 11.4 18 9.3C18 6.1 15.5 3.5 12 3.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    pin: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3.5C8.7 3.5 6 6.2 6 9.5C6 14 12 20.5 12 20.5C12 20.5 18 14 18 9.5C18 6.2 15.3 3.5 12 3.5Z" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="2"/>
        <circle cx="12" cy="9.5" r="2.2" fill="currentColor"/>
      </svg>`,
    repeat: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 4.5L20 7.5L17 10.5M4 11V9.5C4 8.4 4.9 7.5 6 7.5H19.5M7 19.5L4 16.5L7 13.5M20 13V14.5C20 15.6 19.1 16.5 18 16.5H4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    sigma: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.5 5H6.5L13 12L6.5 19H18.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    download: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 4.5V15M12 15L7.8 10.8M12 15L16.2 10.8M5 19H19" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    upload: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 15.5V5M12 5L7.8 9.2M12 5L16.2 9.2M5 19H19" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    trash: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.5 7H19.5M9.5 7V4.8H14.5V7M7 7L7.8 19.2C7.9 20 8.5 20.5 9.3 20.5H14.7C15.5 20.5 16.1 20 16.2 19.2L17 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    doc: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.5 3.5H14.5L18.5 7.5V20.5H6.5V3.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
        <path d="M9.5 11.5H15.5M9.5 15.5H13.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>`,
    settings: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="3.2" stroke="currentColor" stroke-width="2.1"/>
        <path d="M12 3.5V5.5M12 18.5V20.5M3.5 12H5.5M18.5 12H20.5M6 6L7.4 7.4M16.6 16.6L18 18M18 6L16.6 7.4M7.4 16.6L6 18" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
      </svg>`,
    lock: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="10.5" width="14" height="10" rx="3" fill="currentColor"/>
        <path d="M8.5 10.5V7.8C8.5 5.8 10 4.2 12 4.2C14 4.2 15.5 5.8 15.5 7.8V10.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,
    medal: `
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 3.5H13L14.5 10H10.5L9 3.5Z" fill="#FF4B4B"/>
        <path d="M19 3.5H15L13.5 10H17.5L19 3.5Z" fill="#1CB0F6"/>
        <circle cx="14" cy="17.5" r="7" fill="#FFC800" stroke="#C99600" stroke-width="2"/>
        <path d="M14 13.5L15.1 16L17.8 16.3L15.8 18.1L16.3 20.8L14 19.4L11.7 20.8L12.2 18.1L10.2 16.3L12.9 16L14 13.5Z" fill="#FFF7D1"/>
      </svg>`,
    calendar: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3.5" y="5.5" width="17" height="15" rx="3" fill="#FF9600" opacity="0.18" stroke="#FF9600" stroke-width="2"/>
        <path d="M3.5 10.5H20.5M8 3.5V7M16 3.5V7" stroke="#FF9600" stroke-width="2" stroke-linecap="round"/>
        <circle cx="12" cy="15.2" r="2.1" fill="#FF9600"/>
      </svg>`,
    sparkle: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2.5L14.3 9.7L21.5 12L14.3 14.3L12 21.5L9.7 14.3L2.5 12L9.7 9.7L12 2.5Z" fill="#FFC800" stroke="#D99B00" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>`,
    dumbbell: `
      <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="9" width="4" height="10" rx="2" fill="currentColor" opacity="0.82"/>
        <rect x="7" y="6.5" width="3.8" height="15" rx="1.9" fill="currentColor"/>
        <rect x="10.8" y="12.2" width="6.4" height="3.6" rx="1.2" fill="currentColor"/>
        <rect x="17.2" y="6.5" width="3.8" height="15" rx="1.9" fill="currentColor"/>
        <rect x="21" y="9" width="4" height="10" rx="2" fill="currentColor" opacity="0.82"/>
      </svg>`,
    search: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="10.5" cy="10.5" r="6.2" stroke="currentColor" stroke-width="2.4"/>
        <path d="M15.4 15.4L20 20" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`,
    eye: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.5 12C4.6 7.8 8.1 5.8 12 5.8C15.9 5.8 19.4 7.8 21.5 12C19.4 16.2 15.9 18.2 12 18.2C8.1 18.2 4.6 16.2 2.5 12Z" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>
        <circle cx="12" cy="12" r="3" fill="currentColor"/>
      </svg>`,
    eyeOff: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 3L21 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M10.4 6C10.9 5.9 11.4 5.8 12 5.8C15.9 5.8 19.4 7.8 21.5 12C20.7 13.6 19.5 15 18.1 16" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M6.4 7.7C4.8 8.8 3.5 10.2 2.5 12C4.6 16.2 8.1 18.2 12 18.2C13.3 18.2 14.5 18 15.6 17.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
      </svg>`,
    pen: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15.6 4.4L19.6 8.4L8.6 19.4L4 20L4.6 15.4L15.6 4.4Z" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M13.5 6.5L17.5 10.5" stroke="currentColor" stroke-width="2"/>
      </svg>`,
    list: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.5 6.5H20M8.5 12H20M8.5 17.5H20" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>
        <circle cx="4.5" cy="6.5" r="1.5" fill="currentColor"/>
        <circle cx="4.5" cy="12" r="1.5" fill="currentColor"/>
        <circle cx="4.5" cy="17.5" r="1.5" fill="currentColor"/>
      </svg>`,
    target: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2.2"/>
        <circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="2"/>
        <circle cx="12" cy="12" r="1.8" fill="currentColor"/>
      </svg>`,
    quest: `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="3.5" width="16" height="17" rx="3.5" fill="#FFC800" opacity="0.2" stroke="#D99B00" stroke-width="2"/>
        <path d="M8 9.2L10 11.2L14 7.2M8 15.2H16" stroke="#D99B00" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
  };

  function icon(name, size = 20, cls = '') {
    const svg = ICONS[name] || ICONS.star;
    return `<span class="duo-ico ${cls}" style="width:${size}px;height:${size}px;" aria-hidden="true">${svg}</span>`;
  }

  window.DuoIcons = { icon, ICONS };
})();
