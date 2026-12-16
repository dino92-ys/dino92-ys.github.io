// 작은 화면과 파비콘은 꽃잎을 조금 더 넓히고 테두리와 뿌리를 생략합니다.
export function Daisy({ small = false }: { small?: boolean }) {
  const flower = (
    <>
      <g
        fill="white"
        stroke="#214d3c"
        class="daisy-petals"
        stroke-width={small ? 1.4 : 2.05}
        transform={
          small
            ? "translate(20 14) rotate(-8) scale(.98)"
            : "translate(60 35) rotate(-8) scale(.92)"
        }
      >
        {Array.from({ length: 8 }, (_, i) => (
          <path
            transform={`rotate(${i * 45})`}
            d={
              small
                ? "M0-5.2C-1.5-5.2-2.9-8.25-2.9-10.4C-2.9-12.3-1.8-13.4 0-13.4S2.9-12.3 2.9-10.4C2.9-8.25 1.5-5.2 0-5.2Z"
                : "M0-9.6C-2.9-9.6-5.25-15.8-5.25-19.65C-5.25-23.1-3.25-25.3 0-25.3S5.25-23.1 5.25-19.65C5.25-15.8 2.9-9.6 0-9.6Z"
            }
          />
        ))}
      </g>
      <circle
        cx={small ? 20 : 60}
        cy={small ? 14 : 35}
        r={small ? 3.7 : 6.7}
        class="daisy-center"
        fill="#f3ba27"
      />
    </>
  )

  return small ? (
    <svg
      class="daisy-small"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      aria-hidden="true"
      fill="none"
    >
      <path
        stroke="#123e32"
        stroke-width="3"
        stroke-linecap="round"
        d="M21.7 26C21.7 30.3 19.9 32 19.9 38"
      />
      {flower}
      <path
        fill="#123e32"
        d="M16.4 36.1C9.4 37.8 3.4 33.2 1.3 26Q1 24.9 2.2 24.9C10.6 24.7 15.1 29.3 16.4 36.1ZM24.2 36C31.9 37 37.6 31.9 38.8 24.2Q39 23.1 37.9 23.2C30.5 23.8 25.2 28 24.2 36Z"
      />
    </svg>
  ) : (
    <svg
      class="daisy-seal"
      viewBox="0 0 120 120"
      fill="none"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="56.5" stroke="currentColor" stroke-width="3.7" />
      <path stroke="currentColor" stroke-width="4" d="M63 56C64 63 60 68 60 77" />
      {flower}
      <path
        stroke="currentColor"
        stroke-width="4"
        d="M60 76v24m0-23L46 91v5m14-19 14 14v5M54 83H33m33 0h21"
      />
      <g fill="currentColor">
        <path d="M54 73C37 78 24 68 20.3 53.2Q19.8 51.1 22 51C39 50.1 51 57.1 54 73ZM66.4 72.7C83.3 76.1 96.1 65.5 99.1 49.3Q99.5 47.4 97.5 47.5C81.8 48.2 69 55.9 66.4 72.7Z" />
        <circle cx="60" cy="102" r="4.6" />
        <circle cx="46" cy="96" r="3.8" />
        <circle cx="74" cy="96" r="3.8" />
        <circle cx="33" cy="83" r="3.8" />
        <circle cx="87" cy="83" r="3.8" />
      </g>
      <path fill="var(--wash)" d="M56 73Q45 62 32 59Q44 65 52 76ZM64 73Q74 61 88 55Q76 63 68 76Z" />
    </svg>
  )
}
