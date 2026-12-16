export function GardenScene() {
  return (
    <div class="garden-scene">
      <svg
        viewBox="0 0 420 250"
        class="garden-picture"
        aria-hidden="true"
        stroke-linejoin="round"
        stroke-linecap="round"
      >
        <defs>
          {/* 원본 손그림(564×423)의 흰 배경과 글씨만 가려 정원에 겹칩니다. */}
          <clipPath id="dino-portrait-edge">
            <path d="M231 88Q231 59 276 37L290 56Q307 34 341 30L339 53Q363 38 388 46L389 70Q425 57 438 66L434 98Q464 93 472 110L460 138Q477 146 482 160L464 190Q481 200 476 216L459 239Q482 242 472 259L449 279Q467 292 448 305L427 321Q446 337 427 347L404 352Q391 394 366 420L201 424 185 389 202 384 186 363 201 361 192 338 194 326 210 329 217 319 225 336 267 346 267 339Q227 331 210 296L218 280 262 260 264 240 254 249 242 239 229 248 224 239 209 246 197 235 188 247 166 236Q168 190 211 160 213 116 231 88Z" />
          </clipPath>
          <linearGradient id="dino-light">
            <stop stop-color="white" stop-opacity="0" />
            <stop offset=".16" stop-color="white" stop-opacity=".1" />
            <stop offset=".33" stop-color="white" stop-opacity=".95" />
            <stop offset=".39" stop-color="white" />
          </linearGradient>
          <mask id="dino-edge">
            <rect width="420" height="250" fill="url(#dino-light)" />
          </mask>
          <g id="dino-petal">
            <path
              fill="var(--daisy)"
              stroke="var(--petal-edge)"
              stroke-width=".85"
              d="M-1 1C-2-3-6-9-4-14q1-3 4-2 4-2 4 4C4-7 2-2 1 1Z"
            />
            <path stroke="var(--petal-edge)" fill="none" stroke-width=".7" d="M0-3l-1-8" />
          </g>
          <g id="dino-star">
            <use href="#dino-petal" transform="rotate(-16)" />
            <use href="#dino-petal" transform="rotate(24) scale(1 .92)" />
            <use href="#dino-petal" transform="rotate(66)" />
            <use href="#dino-petal" transform="rotate(103) scale(1 .93)" />
            <use href="#dino-petal" transform="rotate(145)" />
            <use href="#dino-petal" transform="rotate(184) scale(.95 1.03)" />
            <use href="#dino-petal" transform="rotate(225)" />
            <use href="#dino-petal" transform="rotate(263) scale(1 .92)" />
            <use href="#dino-petal" transform="rotate(301)" />
            <path
              fill="var(--pollen)"
              stroke="var(--gold)"
              stroke-width=".9"
              d="M-5 0q2-7 8-4 5 5 0 8-7 3-8-4"
            />
            <path
              fill="none"
              stroke="var(--daisy)"
              stroke-width="1.3"
              d="M-2-1l.2-.6m2 1h.2m.1-2h.3"
            />
            <path
              fill="none"
              stroke="var(--gold)"
              stroke-width="1.3"
              d="M2 1l.2-.6m-3 2h.2m1 1h.3"
            />
          </g>
          <g id="dino-frond" stroke="currentColor">
            <path stroke-width="1.8" fill="none" d="M0 0C-1-29 7-77 25-106" />
            <path
              stroke="none"
              fill="currentColor"
              d="M0-19Q-14-24-20-48-1-37 0-19M0-18Q8-36 29-39 16-21 0-18M3-39Q-10-48-11-69 4-54 3-39M3-37Q14-56 34-54 23-41 3-37M8-56Q-3-66 0-84 10-73 8-56M8-55Q20-72 39-70 26-58 8-55M14-74Q6-83 10-100 18-85 14-74M14-73Q29-90 41-86 29-75 14-73M21-91Q25-112 39-121 37-104 21-91"
            />
            <path
              stroke="var(--leaf-rib)"
              opacity=".7"
              fill="none"
              d="m0-20-13-18m15 17 18-13M3-40l-11-21m12 22 19-12M8-58 2-77m7 20 17-10M15-78l-4-14m6 16 15-8m-9-12 12-18"
            />
          </g>
          <g id="dino-leaf">
            <path fill="currentColor" d="M0 0C-16-6-18-18-30-27-9-28 1-14 0 0" />
            <path
              stroke="var(--leaf-rib)"
              stroke-width=".95"
              fill="none"
              opacity=".78"
              d="M-1-2Q-10-17-22-23M-8-12l-2-7m-2 3-7-2"
            />
          </g>
          <g id="dino-sprig">
            <path fill="none" stroke="currentColor" stroke-width="1.8" d="M0 0Q-4-27-16-53" />
            <use href="#dino-leaf" transform="translate(-1 -6) scale(.82 .57)" />
            <use href="#dino-leaf" transform="translate(-3 -13) scale(-.56 .79)" />
            <use href="#dino-leaf" transform="translate(-7 -28) scale(.73 .44)" />
            <use href="#dino-leaf" transform="translate(-10 -36) scale(-.35 .68)" />
            <use href="#dino-leaf" transform="translate(-14 -48) scale(.51 .67)" />
          </g>
          <g id="dino-grass" fill="currentColor">
            <path d="M0 0Q-6-24-24-38-4-31 0-10q-2-31-13-50Q4-42 3-11 6-32 22-47 10-28 7-9q7-13 17-15Q13-13 9 0Z" />
            <path d="M-3 0Q-11-14-25-18-12-18 2 0Z" />
          </g>
          <g id="dino-wings" stroke="var(--rim)" stroke-width="1.2">
            <path
              d="M.2 0C-2-6-12-14-17-13-21-12-19-4-15-1L-11 1C-18 7-9 14-4 9Q-.6 7 .2 0Z"
              fill="var(--wing)"
            />
            <path fill="var(--rim)" d="M-18-7Q-21-17-11-11q-6-1-7 4M-12 5q2 7 8 3-6 6-8-3" />
            <path
              d="M-14-1Q-8-.3-1 1M-9 7L-1 1Q-9-8-15-9"
              fill="none"
              opacity=".58"
              stroke-width=".8"
            />
            <path stroke="var(--daisy)" stroke-width="2" d="M-15-7h.3m2-2h.1m4 14h.2" />
          </g>
          <g id="dino-feelers">
            <path
              d="M-1-3Q-2-8-6-10M.5-4Q1-9 5-11"
              fill="none"
              stroke="var(--rim)"
              stroke-width="1.15"
            />
            <path fill="var(--rim)" d="M0-6q3 1 1 9L0 8Q-2 5-2-3Z" />
            <circle cy="-5" r="1.7" fill="var(--rim)" />
          </g>
        </defs>
        <g mask="url(#dino-edge)">
          <path
            fill="var(--wash-back)"
            d="M0 219Q63 195 122 202C147 197 139 170 183 174 221 174 209 137 263 154 286 161 299 127 328 130 375 138 366 98 420 105V250H0Z"
          />
          <g style={{ color: "var(--wash-leaf)" }}>
            <use href="#dino-sprig" transform="translate(120 238) rotate(-18) scale(.96)" />
            <use href="#dino-sprig" transform="translate(192 230) scale(-.85 1.27)" />
            <use href="#dino-sprig" transform="translate(312 197) rotate(14) scale(1.1 1.25)" />
            <use href="#dino-sprig" transform="translate(397 180) rotate(6) scale(1.3 1.22)" />
            <use href="#dino-grass" transform="translate(417 168) scale(.82 1.2)" />
          </g>
          <path
            fill="var(--bank)"
            d="M24 243Q69 230 91 231C158 205 185 219 237 198 281 181 308 197 355 177Q395 165 420 186V250H24Z"
          />
          <g style={{ color: "var(--mint)" }}>
            <use href="#dino-sprig" transform="translate(122 235) scale(-.78 .89)" />
            <use href="#dino-grass" transform="translate(161 228) scale(1 1.1)" />
            <use href="#dino-sprig" transform="translate(201 221) scale(-1 1)" />
            <use href="#dino-sprig" transform="translate(325 192) scale(.7 1)" />
            <use href="#dino-grass" transform="translate(353 208) scale(.85 1.27)" />
            <use href="#dino-sprig" transform="translate(361 169) rotate(30) scale(.7 .76)" />
            <use href="#dino-sprig" transform="translate(390 193) scale(-1.02 1.06)" />
          </g>
          <g fill="none" stroke="var(--stem)" stroke-width="2.1">
            <path d="M350 216Q367 142 341 98M356 209Q374 180 383 132M322 197Q339 167 320 141" />
            <path d="M169 228Q170 176 145 159" />
          </g>
          <g style={{ color: "var(--greenery)" }}>
            <use href="#dino-leaf" transform="translate(354 149) scale(.88 .6)" />
            <use href="#dino-leaf" transform="translate(355 169) scale(-.63 .95)" />
            <use href="#dino-leaf" transform="translate(378 151) scale(-.59 .47)" />
            <use href="#dino-leaf" transform="translate(328 171) scale(-.48 .61)" />
            <use href="#dino-leaf" transform="translate(154 171) scale(-.4 .5)" />
            <use href="#dino-leaf" transform="translate(167 203) scale(.66 .55)" />
            <use href="#dino-leaf" transform="translate(171 211) scale(-.81 .47)" />
            <use href="#dino-sprig" transform="translate(402 218) rotate(-14)" />
          </g>
          <use
            href="#dino-frond"
            transform="translate(374 205) rotate(-5) scale(1.14 1.29)"
            style={{ color: "var(--greenery)" }}
          />
          <use
            href="#dino-frond"
            transform="translate(184 224) rotate(-12) scale(-.87 .91)"
            style={{ color: "var(--greenery)" }}
          />
          <use
            href="#dino-frond"
            transform="translate(228 204) rotate(-38) scale(.82 .78)"
            style={{ color: "var(--mint)" }}
          />
          <use href="#dino-star" transform="translate(384 129) rotate(24) scale(1 .8)" />
          <use href="#dino-star" transform="translate(144 158) rotate(-23) scale(.98 .82)" />
          <path fill="var(--grass-pale)" d="M42 250C127 228 170 222 214 216S324 220 420 199V250Z" />
          <path
            fill="var(--stem)"
            opacity=".2"
            d="M145 227q47-13 127-15 83-4 83 8 0 10-112 12-79 0-98-5Z"
          />
          <g transform="translate(153 41) scale(.442)">
            <image
              href="./static/icon.png"
              width="564"
              height="423"
              clip-path="url(#dino-portrait-edge)"
            />
          </g>
          <path fill="var(--bank)" d="M204 231q64-22 105-14t62 2l40 21-75 10H198Z" />
          <g transform="translate(-8 10) scale(.936) rotate(-6 186 205)">
            <path d="M91 225q39-6 47-10l120-2q7 12-40 19l-98 2Z" fill="var(--ink)" opacity=".19" />
            <g stroke="var(--binding)" stroke-width="1.65">
              <path
                fill="var(--cloth)"
                d="M116 202l44-27 97 17-1 15-44 26q-3 2-8 1l-89-16q-7-1-5-9Z"
              />
              <path fill="var(--leaves)" d="M113 200l93 16 47-27-1 16-44 26-96-17q-4-6 1-14Z" />
              <path
                fill="var(--binding)"
                opacity=".16"
                stroke="none"
                d="M207 214l46-26-1 16-44 27Z"
              />
              <path
                fill="none"
                stroke-width=".8"
                opacity=".5"
                d="M115 209l93 17 39-24m-134 3 95 17 43-25m-103 19 30 6m38 1 14-9"
              />
              <path fill="var(--cloth)" d="M110 202l44-29q3-2 8-1l93 15q5 1 2 4l-45 27q-3 2-7 1Z" />
              <path
                fill="none"
                stroke="var(--gleam)"
                opacity=".62"
                stroke-width="1"
                d="M119 201l40-25 89 14-41 24Z"
              />
              <path
                fill="var(--binding)"
                d="M113 201q-4 7 1 15l8 1q-5-6-1-14Zm118-16-47 30v13l6 1v-13l48-30Z"
              />
              <path fill="var(--pollen)" stroke-width=".85" d="M152 216l-18 11 7 1 2 3 19-13Z" />
            </g>
            <g
              transform="translate(172 195) matrix(.86 .15 -.76 .48 0 0)"
              stroke="var(--glint)"
              stroke-width="1.7"
              fill="none"
            >
              <path d="M0 15V-8M0 4Q-17 3-14-9-2-7 0 4M0-3Q3-15 15-14 13-2 0-3Z" />
              <path d="m-10 10 5-3L0 9l5-2 5 3" />
            </g>
            <g
              transform="translate(139 190) rotate(-13)"
              stroke="var(--binding)"
              stroke-width="1.15"
            >
              <path fill="var(--pencil)" d="M0 0h89v6H0Z" />
              <path fill="var(--glint)" d="M0 0l-12 3L0 6Z" />
              <path d="M-10 3h3" stroke-width="1.9" />
              <path fill="var(--binding)" d="M81 0h8v6h-8Z" />
              <path d="M2 2h75m6 0h3" stroke="var(--glint)" />
            </g>
          </g>
          <g style={{ color: "var(--greenery)" }}>
            <use href="#dino-grass" transform="translate(138 236) rotate(-7) scale(.76 .52)" />
            <use href="#dino-grass" transform="translate(268 229) scale(.55 .42)" />
            <use href="#dino-sprig" transform="translate(307 230) rotate(-13) scale(.59 .58)" />
            <use href="#dino-sprig" transform="translate(241 235) rotate(6) scale(-.46 .45)" />
            <use href="#dino-grass" transform="translate(325 230) scale(-.94 .82)" />
            <use href="#dino-sprig" transform="translate(338 235) rotate(-2) scale(-1 .87)" />
            <use href="#dino-sprig" transform="translate(421 234) rotate(-2) scale(.9 .99)" />
          </g>
          <g style={{ color: "var(--stem)" }}>
            <use href="#dino-grass" transform="translate(107 248) scale(.67 .58)" />
            <use href="#dino-grass" transform="translate(221 238) scale(.48 .3)" />
            <use href="#dino-sprig" transform="translate(367 245) scale(.7 .71)" />
            <use href="#dino-grass" transform="translate(394 242) scale(1.14 1.18)" />
          </g>
          <use
            href="#dino-frond"
            transform="translate(341 241) rotate(23) scale(.75 .67)"
            style={{ color: "var(--deep-fern)" }}
          />
          <use
            href="#dino-frond"
            transform="translate(130 246) rotate(-26) scale(-.68 .66)"
            style={{ color: "var(--deep-fern)" }}
          />
          <path fill="none" stroke="var(--stem)" stroke-width="2" d="M351 237Q351 205 335 187" />
          <use href="#dino-star" transform="translate(335 187) rotate(-18) scale(.96 .81)" />
          <path
            fill="var(--mint)"
            d="M55 250Q120 226 177 235L138 241q64-6 88 9Zm204 0q25-5 59-9l-17-1q62-14 119-12v22Z"
          />
          <path
            fill="none"
            stroke="var(--greenery)"
            stroke-width="1.6"
            d="M126 245l-5-8m9 7 6-10m26-5-5-3m118 17 5-5m9-2 2-6m18 15 4-7m-7 6-3-4m63-3-5-9m10 8 2-5M75 237l-4-7m6 6 4-5"
          />
        </g>
        <g transform="translate(151 133) scale(.82)">
          <g class="butterfly">
            <g class="flutter">
              <use href="#dino-wings" />
              <use href="#dino-wings" transform="scale(-1 1)" />
            </g>
            <use href="#dino-feelers" />
          </g>
        </g>
      </svg>
      <details class="dino-message">
        <summary aria-label="정원의 공룡에게 말 걸기" />
        <span>꽃은 안 먹어요. 육식이라서.</span>
      </details>
    </div>
  )
}

export function CookieArt() {
  return <img class="cookie-art" src="./static/cookies.svg" alt="" width="240" height="150" />
}
