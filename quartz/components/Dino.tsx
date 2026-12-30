// Keep the plate bases in local coordinates so each can move independently.
const plates = [
  [430, 278, "M-86 34Q-21-115 63-132Q40-87 62 6L32 52Z"],
  [558, 270, "M-115 21Q-7-202 169-193Q91-132 113 42L-40 76Z"],
  [675, 338, "M-86-53Q47-226 192-134Q84-129 78 65L-45 97Z"],
  [688, 460, "M-39-75Q126-216 250-89C138-93 154 70-52 71Z"],
  [646, 582, "M-50-35Q154-144 235-55C134-70 152 56-37 110Z"],
  [681, 700, "M-59-31Q147-123 207-80Q129-41 121 101L-14 93Z"],
  [816, 792, "M-68-6Q72-136 139-122Q92-74 111 52L-43 64Z"],
  [956, 802, "M-49 41Q-4-91 54-113Q50-80 106-75L78 13Z"],
  [1067, 741, "M-57 9Q12-27-30-69Q2-96 40-46L-30 42Z"],
] as const

/** Inline SVG shared by the home garden and the 404 portrait. */
export function Dino({
  x = 0,
  y = 0,
  size = "100%",
}: {
  x?: number
  y?: number
  size?: number | string
}) {
  return (
    <svg
      class="garden-dino"
      x={x}
      y={y}
      width={size}
      height={size}
      viewBox="0 0 1220 1220"
      aria-hidden="true"
      stroke="#393a1f"
      stroke-width="13"
      stroke-linejoin="round"
      stroke-linecap="round"
    >
      <defs>
        <linearGradient id="dino-moss" x1="0" y1="0" x2=".65" y2="1">
          <stop stop-color="#d7de89" />
          <stop offset=".52" stop-color="#a6be61" />
          <stop offset="1" stop-color="#799b4d" />
        </linearGradient>
        <linearGradient id="dino-amber" x1=".5" y1="0" x2=".3" y2="1">
          <stop stop-color="#ffc859" />
          <stop offset=".58" stop-color="#ffab33" />
          <stop offset="1" stop-color="#e58423" />
        </linearGradient>
      </defs>
      <g fill="url(#dino-amber)" stroke="#965722">
        {plates.map(([x, y, d], index) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            {/* The resting outline keeps hover stable when a tip moves away from the cursor. */}
            <path d={d} fill="transparent" stroke="transparent" stroke-width="60" />
            <path class="dino-plate" style={{ "--order": index }} d={d} />
          </g>
        ))}
      </g>
      {/* Far leg and forearm */}
      <path
        fill="#819e4e"
        d="M469 836Q323 921 403 1022L380 1068Q305 1082 304 1152Q345 1176 505 1155Q530 1111 510 1073Q582 1041 536 937Z"
      />
      <path
        fill="#fff1ce"
        d="M304 1152Q317 1106 354 1121Q382 1090 408 1120Q454 1113 443 1163L308 1160ZM354 1121L339 1157M408 1120L396 1159"
      />
      <path fill="#819e4e" d="M461 755Q376 656 338 710L321 745L347 771L375 764Q425 820 460 812Z" />
      <path
        fill="#fff1ce"
        d="M352 709Q324 695 316 724L341 731Q312 745 323 765L356 757Q335 775 351 791L377 755"
      />

      {/* Tail, tucked waist and chest */}
      <path
        fill="url(#dino-moss)"
        d="M397 577C518 656 344 671 449 887Q503 1027 692 1011C883 1024 1053 890 1110 693Q1115 671 1093 688C972 867 795 843 657 679Q593 604 677 506Z"
      />
      <path
        fill="#ffe7ad"
        stroke="none"
        d="M399 593Q488 615 429 722Q383 852 530 972Q755 1072 960 881C780 976 564 945 526 797Q484 630 466 569Z"
      />
      <path
        fill="none"
        stroke="#d6b06c"
        stroke-width="9"
        d="M422 815Q465 839 537 817M448 878Q488 902 554 879M486 936Q524 950 572 934"
      />
      <path
        fill="#6a8841"
        stroke="none"
        d="M591 616q24-2 21 34t-32 1q-19-32 11-35M657 709q41-6 53 28t-30 26q-57-32-23-54M787 839q32 1 47 36t-29 16q-40-36-18-52M864 854q39-8 21 20t-34 5q-1-22 13-25"
      />
      {/* Near leg and the three little toes */}
      <path
        fill="url(#dino-moss)"
        d="M653 796C550 850 502 996 625 1049Q682 1096 575 1132Q532 1194 807 1161Q833 1125 800 1064Q771 1030 803 994Q863 881 799 842"
      />
      <path
        fill="#fff1ce"
        d="M565 1164Q568 1111 617 1129Q663 1085 687 1127Q736 1116 746 1171L561 1171ZM617 1129L609 1167M687 1127L678 1166"
      />
      <path
        fill="url(#dino-moss)"
        d="M538 674Q518 690 511 722Q461 683 431 751L478 779Q547 823 584 738"
      />
      <path
        fill="#fff1ce"
        d="M460 724Q427 721 420 749L448 750Q426 761 434 788L464 772Q444 794 468 802L486 775"
      />

      {/* The domed forehead flows into the short snout. */}
      <path
        fill="url(#dino-moss)"
        d="M643 562C784 379 677 212 433 261C310 287 272 347 192 362Q101 400 128 493Q143 518 186 511L360 487L236 601C225 647 277 647 356 627Q495 601 572 537"
      />
      <path
        fill="none"
        stroke="#eaf099"
        stroke-width="14"
        d="M179 405Q201 383 237 374M316 333Q385 282 451 283"
      />
      <g fill="#718f44" stroke="none">
        <ellipse cx="509" cy="310" rx="33" ry="17" transform="rotate(22 509 310)" />
        <ellipse cx="598" cy="356" rx="37" ry="25" transform="rotate(42 598 356)" />
        <ellipse cx="657" cy="416" rx="15" ry="23" transform="rotate(-20 657 416)" />
      </g>
      <path fill="#444323" stroke="none" d="M176 421Q184 395 200 406Q193 428 176 421Z" />
      <path fill="#fff6dc" d="M350 387Q392 376 432 341C466 419 388 457 350 387Z" />
      <path fill="#503820" stroke="none" d="M352 387L404 360Q428 412 390 421Q362 414 352 387Z" />
      <circle cx="372" cy="397" r="10" fill="white" stroke="none" />
      <path fill="none" stroke-width="17" d="M331 393Q391 376 444 330" />
      <path fill="#662f25" d="M155 510Q284 515 397 469Q404 555 312 592Q241 612 225 601L245 541Z" />
      <path fill="#f68e79" stroke="none" d="M255 592Q294 527 362 541Q327 585 255 592Z" />
      <g fill="#fff5d9" stroke-width="10">
        <path d="M170 512L201 542Q212 544 224 509Q243 556 254 551L280 502Q313 557 332 493Q358 536 373 480Z" />
        <path d="M226 603L244 576L268 597L289 559L322 586L339 552L355 564Q309 609 226 603Z" />
      </g>
    </svg>
  )
}
