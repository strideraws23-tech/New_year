function seeded(index, salt = 0) {
  const x = Math.sin((index + 1 + salt) * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

const FLAKES = Array.from({ length: 30 }, (_, index) => ({
  cx: 84 + seeded(index, 1) * 352,
  cy: 72 + seeded(index, 2) * 350,
  r: 1.3 + seeded(index, 3) * 2.1,
  delay: -(seeded(index, 4) * 9),
  duration: 6 + seeded(index, 5) * 5.5,
  opacity: 0.5 + seeded(index, 6) * 0.45,
}))

function Pine({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-3.5" y="-15" width="7" height="18" rx="2" fill="#3b2825" />
      <path d="M0 -8 -29 5 H29 Z" fill="#1c5849" />
      <path d="M0 -39 -22 -6 H22 Z" fill="#256e5a" />
      <path d="M0 -68 -16 -32 H16 Z" fill="#2f8169" />
      <path d="M0 -68 -8.5 -50 Q0 -44 8.5 -50 Z" fill="#f5f7f2" />
      <path d="M-21 -12 Q-12 -16 -4 -11 Q2 -8 8 -12" fill="none" stroke="#f5f7f2" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
    </g>
  )
}

export default function SnowGlobe({ recipient, occasion }) {
  const isValentine = occasion === 'valentine'
  const plaqueLabel = `for ${recipient}`
  const plaqueSize = Math.max(9.5, Math.min(21, 150 / (plaqueLabel.length * 0.54)))

  return (
    <svg
      className="globe-svg"
      viewBox="0 0 520 580"
      role="img"
      aria-label={isValentine ? 'A Valentine globe with a boy and girl standing together among floating hearts' : 'A snow globe with a cozy cabin, snowy pine trees and falling snow'}
    >
      <defs>
        <clipPath id="globeClip">
          <circle cx="260" cy="250" r="196" />
        </clipPath>
        <linearGradient id="globeSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isValentine ? '#4a1530' : '#0a1b3a'} />
          <stop offset="48%" stopColor={isValentine ? '#9e365f' : '#173e68'} />
          <stop offset="100%" stopColor={isValentine ? '#ef91aa' : '#3a7b93'} />
        </linearGradient>
        <linearGradient id="baseGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isValentine ? '#e84a78' : '#b63d4e'} />
          <stop offset="55%" stopColor={isValentine ? '#a81f4a' : '#8a2438'} />
          <stop offset="100%" stopColor={isValentine ? '#5d1735' : '#5c1426'} />
        </linearGradient>
        <linearGradient id="cabinWall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8a4532" />
          <stop offset="100%" stopColor="#4e221d" />
        </linearGradient>
        <radialGradient id="glassShade" cx="50%" cy="38%" r="68%">
          <stop offset="55%" stopColor="#04101f" stopOpacity="0" />
          <stop offset="100%" stopColor="#04101f" stopOpacity="0.55" />
        </radialGradient>
        <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe4a3" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffe4a3" stopOpacity="0" />
        </radialGradient>
        <filter id="globeBlur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="softBlur" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* ------- Globe ------- */}
      <g>
        <circle cx="260" cy="250" r="199" fill="url(#globeSky)" />

        <g clipPath="url(#globeClip)">
          {/* stars */}
          <g fill="#fff8e6">
            <circle cx="124" cy="118" r="2" opacity="0.85" />
            <circle cx="168" cy="86" r="1.5" opacity="0.65" />
            <circle cx="224" cy="122" r="1.8" opacity="0.7" />
            <circle cx="290" cy="84" r="1.4" opacity="0.7" />
            <circle cx="424" cy="196" r="1.8" opacity="0.7" />
            <circle cx="100" cy="238" r="1.4" opacity="0.6" />
            <circle cx="408" cy="88" r="1.6" opacity="0.8" />
            <circle cx="136" cy="186" r="1.2" opacity="0.55" />
            <circle cx="330" cy="176" r="1.4" opacity="0.6" />
          </g>
          <path d="M322 104l2.7 7.3 7.3 2.7-7.3 2.7-2.7 7.3-2.7-7.3-7.3-2.7 7.3-2.7z" fill="#ffe9b8" opacity="0.95" />
          <path d="M158 148l2.2 6 6 2.2-6 2.2-2.2 6-2.2-6-6-2.2 6-2.2z" fill="#ffe9b8" opacity="0.8" />
          <path d="M432 234l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2z" fill="#ffe9b8" opacity="0.75" />

          <g style={{ display: isValentine ? 'none' : undefined }}>
          {/* moon */}
          <circle cx="374" cy="134" r="52" fill="url(#moonGlow)" />
          <circle cx="374" cy="134" r="25" fill="#ffe7ad" />
          <circle cx="366" cy="128" r="4.5" fill="#ecd094" opacity="0.7" />
          <circle cx="382" cy="141" r="6" fill="#ecd094" opacity="0.55" />
          <circle cx="379" cy="124" r="2.6" fill="#ecd094" opacity="0.6" />

          {/* aurora */}
          <g filter="url(#globeBlur)">
            <ellipse cx="176" cy="156" rx="122" ry="24" fill="#62d8b8" opacity="0.34" transform="rotate(-12 176 156)" />
            <ellipse cx="306" cy="122" rx="104" ry="18" fill="#f6c453" opacity="0.2" transform="rotate(8 306 122)" />
            <ellipse cx="250" cy="196" rx="150" ry="18" fill="#7b9cff" opacity="0.18" />
          </g>

          {/* far hills */}
          <path d="M58 358 C126 326 190 336 250 352 C316 370 388 342 464 358 L464 462 L58 462 Z" fill="#6f8ca8" opacity="0.55" />

          {/* back snow hill */}
          <path d="M56 384 C140 344 230 354 300 372 C360 387 420 368 464 384 L464 462 L56 462 Z" fill="#dde9ef" />

          {/* smoke from chimney */}
          <g filter="url(#softBlur)" fill="#f7eedf" opacity="0.34">
            <circle cx="306" cy="248" r="7" />
            <circle cx="314" cy="232" r="10" />
            <circle cx="304" cy="212" r="13" />
          </g>

          {/* cabin */}
          <g>
            <rect x="296" y="264" width="15" height="38" fill="#5a2a25" />
            <rect x="292" y="260" width="23" height="9" rx="4" fill="#fbf6ec" />
            <rect x="220" y="306" width="92" height="70" rx="3" fill="url(#cabinWall)" />
            <rect x="296" y="306" width="16" height="70" rx="2" fill="#351614" opacity="0.35" />
            <rect x="220" y="370" width="92" height="6" rx="3" fill="#f0e9dc" opacity="0.85" />
            <circle cx="243" cy="336" r="24" fill="#ffd36b" opacity="0.35" filter="url(#softBlur)" />
            <rect x="232" y="323" width="23" height="24" rx="3" fill="#ffd36b" />
            <path d="M243.5 323v24M232 335h23" stroke="#5a2a25" strokeWidth="2.4" />
            <rect x="229" y="347" width="29" height="4.5" rx="2.2" fill="#f7f1e6" />
            <path d="M276 376v-27c0-5.5 4.2-9.5 9-9.5s9 4 9 9.5v27Z" fill="#2a1415" />
            <circle cx="288.5" cy="357" r="1.8" fill="#f6c453" />
            <path d="M200 314 266 256 332 314Z" fill="#3a1817" />
            <path d="M207 309 266 260 325 309Z" fill="#f6efe3" />
            <path d="M250 276 Q266 261 282 276 Q274 271 266 275 Q258 271 250 276Z" fill="#ffffff" opacity="0.9" />
            <path d="M205 313h122" stroke="#3a1817" strokeWidth="2.4" />
            <g>
              <circle cx="214" cy="314" r="3.1" fill="#ff7b6b" />
              <circle cx="232" cy="314" r="3.1" fill="#f6c453" />
              <circle cx="250" cy="314" r="3.1" fill="#7ce0c0" />
              <circle cx="268" cy="314" r="3.1" fill="#ff7b6b" />
              <circle cx="286" cy="314" r="3.1" fill="#f6c453" />
              <circle cx="304" cy="314" r="3.1" fill="#7ce0c0" />
              <circle cx="322" cy="314" r="3.1" fill="#ff7b6b" />
            </g>
          </g>

          {/* pines behind the snowman */}
          <Pine x={122} y={394} scale={1.04} />
          <Pine x={156} y={380} scale={0.7} />
          <Pine x={398} y={378} scale={0.86} />
          <Pine x={428} y={398} scale={1.12} />
          <Pine x={100} y={372} scale={0.56} />

          {/* snowman */}
          <g>
            <ellipse cx="184" cy="401" rx="26" ry="5" fill="#0b1b33" opacity="0.16" />
            <circle cx="184" cy="382" r="17" fill="#fcfaf5" />
            <circle cx="184" cy="359" r="11.5" fill="#fcfaf5" />
            <rect x="170" y="345" width="28" height="5" rx="2.5" fill="#242b45" />
            <rect x="174" y="331" width="20" height="15" rx="3" fill="#242b45" />
            <rect x="172" y="366" width="24" height="6" rx="3" fill="#e8574f" />
            <rect x="188" y="369" width="6" height="14" rx="3" fill="#e8574f" />
            <circle cx="180.5" cy="356" r="1.5" fill="#242b45" />
            <circle cx="187.5" cy="356" r="1.5" fill="#242b45" />
            <path d="M184 359.5 192 362 184 364Z" fill="#f59e42" />
            <circle cx="184" cy="380" r="1.6" fill="#3a3a48" />
            <circle cx="184" cy="388" r="1.6" fill="#3a3a48" />
            <path d="M166 356 154 348M166 357l-13 2" stroke="#5a3a2b" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* front snow bank */}
          <path d="M56 432 C150 410 350 408 464 432 L464 462 L56 462 Z" fill="#f9f7f1" />
          </g>

          {isValentine && (
            <g className="globe-valentine" aria-hidden="true">
              <circle cx="260" cy="220" r="118" fill="#ffb3c7" opacity="0.12" />
              <path d="M156 400 C210 365 314 363 368 400 L368 450 L156 450 Z" fill="#a33a62" opacity="0.62" />
              <path d="M64 412 C148 386 207 405 260 394 C323 380 388 394 456 415 L456 462 L64 462 Z" fill="#efabc0" />

              <path d="M260 128 C239 106 207 115 207 145 C207 167 237 188 260 206 C283 188 313 167 313 145 C313 115 281 106 260 128Z" fill="#ff6f9c" opacity="0.8" />
              <path d="M260 140 C247 126 227 131 227 149 C227 162 246 176 260 187 C274 176 293 162 293 149 C293 131 273 126 260 140Z" fill="#ffd5e2" />

              <ellipse cx="258" cy="407" rx="82" ry="12" fill="#6c2448" opacity="0.24" />

              <g aria-hidden="true">
                <path d="M194 350 Q205 323 230 323 Q255 323 264 350 L261 397 L190 397Z" fill="#35557c" />
                <path d="M200 343 Q187 352 184 370 L207 376 L218 350Z" fill="#456d96" />
                <path d="M246 344 Q265 345 278 362 L267 375 L245 358Z" fill="#35557c" />
                <path d="M199 391 L227 391 L225 410 L196 410Z" fill="#25364e" />
                <path d="M194 408 L210 408 L209 419 L187 419 Q186 413 194 408Z" fill="#332535" />
                <path d="M218 408 L233 408 L241 419 L220 419 Q216 415 218 408Z" fill="#332535" />
                <path d="M215 315 L215 330 L234 330 L233 313Z" fill="#e9b18f" />

                <path d="M274 350 Q284 322 309 322 Q334 322 345 350 L346 397 L272 397Z" fill="#e84a78" />
                <path d="M280 344 Q265 349 254 365 L268 376 L291 354Z" fill="#f06b91" />
                <path d="M329 344 Q347 348 354 365 L339 375 L320 352Z" fill="#e84a78" />
                <path d="M285 390 L334 390 L340 407 Q309 416 276 407Z" fill="#c93568" />
                <path d="M287 405 L302 405 L300 419 L280 419 Q279 413 287 405Z" fill="#6e2946" />
                <path d="M319 405 L334 405 L344 419 L324 419 Q318 415 319 405Z" fill="#6e2946" />
                <path d="M291 315 L291 330 L310 330 L310 313Z" fill="#f1bf9f" />

                <path d="M194 286 Q190 258 214 249 Q245 250 254 280 L250 309 L205 312Z" fill="#34232a" />
                <circle cx="224" cy="281" r="31" fill="#e9b18f" />
                <path d="M193 278 Q194 246 224 246 Q253 249 256 278 Q240 263 224 269 Q208 279 193 278Z" fill="#34232a" />
                <path d="M199 261 Q184 272 194 301 L205 307 L208 268Z" fill="#34232a" />
                <path d="M210 282 Q215 278 220 282 M230 282 Q235 278 240 282" fill="none" stroke="#38272d" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M213 296 Q224 306 236 296" fill="none" stroke="#a64d59" strokeWidth="2.5" strokeLinecap="round" />
                <ellipse cx="205" cy="292" rx="5" ry="3" fill="#f27f91" opacity="0.62" />
                <ellipse cx="243" cy="292" rx="5" ry="3" fill="#f27f91" opacity="0.62" />
                <circle cx="215" cy="284" r="1.5" fill="#38272d" />
                <circle cx="235" cy="284" r="1.5" fill="#38272d" />

                <path d="M273 283 Q274 254 302 248 Q331 251 339 281 L337 315 L281 313Z" fill="#5c342c" />
                <circle cx="305" cy="281" r="31" fill="#f1bf9f" />
                <path d="M274 278 Q276 247 306 247 Q336 250 338 279 Q323 264 307 269 Q291 278 274 278Z" fill="#5c342c" />
                <path d="M279 266 Q267 283 277 311 L289 307 L291 266Z" fill="#5c342c" />
                <path d="M290 281 Q295 277 300 281 M310 281 Q315 277 320 281" fill="none" stroke="#5c342c" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M294 295 Q305 305 317 295" fill="none" stroke="#b65b68" strokeWidth="2.5" strokeLinecap="round" />
                <ellipse cx="284" cy="291" rx="5" ry="3" fill="#f27f91" opacity="0.62" />
                <ellipse cx="326" cy="291" rx="5" ry="3" fill="#f27f91" opacity="0.62" />
                <circle cx="295" cy="283" r="1.5" fill="#5c342c" />
                <circle cx="315" cy="283" r="1.5" fill="#5c342c" />
                <path d="M326 255 Q337 248 343 258 Q335 262 328 266Z" fill="#ff91ac" />
                <circle cx="341" cy="254" r="4" fill="#ffd5e2" />

                <path d="M245 354 Q259 374 281 354" fill="none" stroke="#e9b18f" strokeWidth="10" strokeLinecap="round" />
                <path d="M249 354 Q260 365 276 354" fill="none" stroke="#f1bf9f" strokeWidth="5" strokeLinecap="round" />
              </g>

              {[
                [125, 244, 0.7],
                [378, 256, 0.65],
                [151, 313, 0.45],
                [362, 318, 0.5],
                [174, 178, 0.42],
                [346, 178, 0.4],
              ].map(([x, y, scale], index) => (
                <path
                  key={index}
                  d="M0 10 C-14 0 -12 -10 -4 -10 C0 -10 2 -7 4 -5 C6 -7 8 -10 12 -10 C20 -10 22 0 8 10 L4 14Z"
                  transform={`translate(${x} ${y}) scale(${scale})`}
                  fill={index % 2 === 0 ? '#ffb3c7' : '#ffd5e2'}
                  opacity="0.88"
                />
              ))}

              {FLAKES.slice(0, 8).map((flake, index) => (
                <path
                  key={index}
                  d={`M${flake.cx} ${flake.cy}c-2-2-4-4-4-6 0-2 3-3 4-1 2-2 4-1 4 1 0 2-2 4-4 6Z`}
                  fill="#fff0f4"
                  opacity={flake.opacity}
                  className="globe-heart"
                  style={{ animationDelay: `${flake.delay}s`, animationDuration: `${flake.duration}s` }}
                />
              ))}
            </g>
          )}

          {/* falling snow inside the globe */}
          {!isValentine && (
            <g>
              {FLAKES.map((flake, index) => (
                <circle
                  key={index}
                  className="globe-flake"
                  cx={flake.cx}
                  cy={flake.cy}
                  r={flake.r}
                  fill="#ffffff"
                  opacity={flake.opacity}
                  style={{ animationDelay: `${flake.delay}s`, animationDuration: `${flake.duration}s` }}
                />
              ))}
            </g>
          )}
        </g>

        {/* glass shading + rim */}
        <circle cx="260" cy="250" r="198" fill="url(#glassShade)" />
        <circle cx="260" cy="250" r="197" fill="none" stroke="rgba(247,238,223,0.55)" strokeWidth="5" />
        <circle cx="260" cy="250" r="190" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
        <path
          d="M116 198 C120 134 164 88 224 72"
          fill="none"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M400 334 C384 380 350 412 312 432"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>

      {/* ------- Base ------- */}
      <g>
        <ellipse cx="260" cy="442" rx="178" ry="34" fill="#000000" opacity="0.22" />
        <path
          d="M86 436 C90 482 116 512 158 528 C200 542 320 542 362 528 C404 512 430 482 434 436 Z"
          fill="url(#baseGrad)"
        />
        <ellipse cx="260" cy="436" rx="174" ry="32" fill={isValentine ? '#e84a78' : '#b84050'} />
        <ellipse cx="260" cy="436" rx="160" ry="26" fill={isValentine ? '#a81f4a' : '#9d2c40'} />
        <path d="M102 480 C160 514 360 514 418 480" fill="none" stroke={isValentine ? '#ffd5e2' : '#efbf63'} strokeWidth="4" strokeLinecap="round" opacity="0.85" />
        <ellipse cx="126" cy="444" rx="35" ry="8" fill={isValentine ? '#ffb3c7' : '#f8f4ec'} />
        <ellipse cx="398" cy="441" rx="28" ry="7" fill={isValentine ? '#ffb3c7' : '#f8f4ec'} />
        <ellipse cx="448" cy="436" rx="12" ry="5" fill={isValentine ? '#ffb3c7' : '#f8f4ec'} />

        <rect x="174" y="462" width="172" height="44" rx="11" fill="#f8efdf" stroke="#4b1324" strokeWidth="2.5" />
        <circle cx="186" cy="484" r="2.6" fill="#b08a4a" />
        <circle cx="334" cy="484" r="2.6" fill="#b08a4a" />
        <text
          x="260"
          y="491"
          textAnchor="middle"
          fontFamily="Fraunces, Georgia, serif"
          fontStyle="italic"
          fontWeight="600"
          fontSize={plaqueSize}
          fill="#3a1520"
        >
          {plaqueLabel}
        </text>
      </g>
    </svg>
  )
}
