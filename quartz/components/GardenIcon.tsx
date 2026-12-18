const icons = {
  home: "M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z",
  learning: "M2 4q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zM12 5v15",
  notes:
    "M6 3h13a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 0v18m4-13h4m-4 4h3",
  projects: "M3 6a2 2 0 0 1 2-2h5l2.5 3H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18",
  blog: "M4 20l4-1 13-13-4-4L4 15zM14 5l4 4M12 20h9",
  tags: "M10 3 6 21M18 3l-4 18M4 9h17M3 15h17",
  map: "M11 6a3 3 0 1 1 6 0 3 3 0 0 1-6 0 M2 15a3 3 0 1 1 6 0 3 3 0 0 1-6 0M15 18a3 3 0 1 1 6 0 3 3 0 0 1-6 0 M7 13l5-5m3 1 2 6M8 16l7 1.5",
  menu: "M3 6h18M3 12h18M3 18h18",
  moon: "M20.8 14a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  back: "M20 12H4m6-6-6 6 6 6",
  up: "M12 20V4m-6 6 6-6 6 6",
  sprout:
    "M11 21c0-9 3-13 9-17M12 14C5 14 2.5 11 2 6c6 0 10 2 10 8ZM13 10C13 4 17 2 22 2c0 6-3 10-9 10M5 21h13",
}

export function GardenIcon({ name }: { name: keyof typeof icons }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  )
}
