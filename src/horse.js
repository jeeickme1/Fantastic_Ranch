'use strict'
// Orthographic horse rig. All views share the same 200 × 130 ground plane.
function figure(id, view = 'pasture', equipment = null) {
  const [coat, shade, hair] = coats[id],
    prefix = view + id
  const glow = ['#ffa964', '#fffaf2', '#95899b', '#ffeeb1', '#da8856', '#e88449', '#ffbe7d', '#fff0bc'][
    id
  ]
  const lock = ['#be4927', '#c5bfc0', '#53495b', '#ffe4a0', '#91634a', '#684033', '#e97636', '#ae8856'][
    id
  ]
  const paint = (name) => 'url(#' + prefix + name + ')'
  const gradient = (name, colors, radial = false) => {
    const type = radial ? 'radialGradient' : 'linearGradient'
    return `<${type} id="${prefix + name}" ${radial ? 'cx=".38" cy=".29" r=".72"' : 'x2=".2" y2="1"'}>${colors.map((color, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${color}"/>`).join('')}</${type}>`
  }
  const legs = [0, 1, 2, 3].map(
    (i) =>
      `<g class="limb" fill="${i < 2 ? shade : paint('leg')}" stroke="${shade}" stroke-width=".6" stroke-linejoin="round"><path/><g><path fill="${[0, 4].includes(id) ? '#fff2d6' : shade}" d="M-3 -10q3 2 6 0l1 7h-7Z"/><path d="M-3 -5Q0 -7 4 -5L7 -.6Q3 1 -4 0Z" fill="#36252a" stroke="#291d25"/><path d="M-2 -4l5 -.4 1 1-6 .5" fill="#a88a78" stroke="none"/></g></g>`,
  )
  const white = [0, 4, 5].includes(id)
  const star = [2, 6].includes(id)
  const eye = `<path fill="${shade}" opacity=".72" d="M-7 0Q-2 -10 6 -1Q-1 -5 -7 0M-5 4Q1 8 5 2Q1 6 -5 4"/>
 <path d="M-8 -5Q-4 -1 -2 -5Q4 -6 6 2Q0 -5 -8 -5" fill="#391d21"/>
 <path d="M-6 -3Q-3 -1 -2 -3Q3 -6 5 1Q0 6 -4 1Z" fill="#301b1a"/><ellipse rx="3.3" ry="3.4" fill="#281927"/><path d="M-3 1Q0 3 3 0Q1 5 -3 1" fill="#eb9232"/><circle cx="1" cy="-1.6" r="1.25" fill="white"/><circle cx="-1.5" cy="1" r=".55" fill="#ffdeb3"/>`
  // Fine locks follow the curves of the mane and the mobile tail.
  const strokes = (lines) =>
    lines
      .map(
        (d, i) =>
          `<path d="${d}" fill="none" stroke="${[glow, hair, lock][i % 3]}" stroke-width="${[0.65, 0.85, 1.3][i % 3]}" stroke-linecap="round" opacity=".8"/>`,
      )
      .join('')
  const gear = equipment ?? s.herd.find((x) => x.id === id)?.gear
  const mane = paint('mane')
  return `<svg viewBox="0 0 200 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <defs>${gradient('fur', [glow, coat, coat, shade], true) + gradient('shine', ['#fff5ce', glow, coat, shade], true) + gradient('leg', [coat, shade, coat, shade]) + gradient('mane', [hair, lock, hair, lock, hair]) + gradient('snout', ['#96716a', '#513135', '#33242d'], true)}</defs>
  <ellipse class="shade" cx="100" cy="119" rx="66" ry="5.6" fill="#372007" opacity=".32"/>
  <g class="tail"><path d="M56 46C34 32 19 52 24 72S24 99 10 101Q21 104 27 97Q23 106 15 107C51 108 31 66 49 56L55 57Z" fill="${mane}"/>
  <path d="M49 46Q16 38 29 78Q34 98 18 105M45 51Q32 58 34 71T30 98M39 45C24 51 24 63 26 68" fill="none" stroke="${glow}" stroke-width="1" opacity=".66"/>
  <path d="M56 46C34 32 19 52 24 72S24 99 10 101Q21 104 27 97Q23 106 15 107C51 108 31 66 49 56L55 57Z" fill="none" stroke="${shade}" stroke-width=".8"/>
  ${strokes([
    'M53 44C32 37 22 52 28 75Q36 100 19 105',
    'M49 51C21 55 48 87 28 102',
    'M54 45C37 41 21 52 26 74S27 95 18 98',
    'M48 51C29 59 44 78 36 96',
    'M49 46Q13 37 23 73C28 90 23 97 10 100',
    'M48 54C30 58 47 93 29 103',
    'M48 49C33 50 30 63 32 73',
    'M29 79Q37 101 17 106',
  ])}
  <path class="strand" d="M49 45Q14 39 22 74T7 96Q28 104 25 76T49 45" fill="${hair}"/></g>
  ${legs[0] + legs[1]}
  <g class="barrel">
  <path d="M46 59C44 40 56 34 73 38Q96 44 115 38C149 27 157 74 130 78Q103 84 78 73Q71 71 59 79Q48 76 46 59Z" fill="${paint('fur')}" stroke="${shade}" stroke-width="1.3"/>
  <path fill="${paint('shine')}" opacity=".5" d="M74 43Q97 48 117 42L103 64Q88 66 81 60Z"/>
  <path d="M82 61Q91 70 106 70Q90 69 82 61M92 59Q96 65 105 65Q97 66 92 59M99 58Q104 63 111 64Q103 65 99 58" fill="${glow}" opacity=".5"/>
  <path d="M76 64Q100 77 131 68Q113 87 76 64" fill="${shade}" opacity=".36"/>
  <path d="M66 42Q93 50 112 42Q83 56 66 42" fill="#fff5be" opacity=".42"/>
  </g>
  ${legs[2] + legs[3]}
  <g class="quarters">
  <path d="M49 51C55 32 84 39 80 58C77 68 64 69 60 81Q45 73 49 51" fill="${paint('fur')}"/>
  <path d="M50 54Q48 70 59 78Q57 69 65 64Q51 72 50 54M69 45Q79 50 72 61Q83 52 69 45" fill="${shade}" opacity=".5"/>
  <path d="M51 53C52 42 65 38 73 46Q59 42 51 53" fill="#fff2bf" opacity=".65"/>
  <path d="M52 52Q57 39 70 44Q59 44 52 52M65 70Q81 56 75 50Q85 59 65 70" fill="${glow}"/>
  ${id === 6 ? '<path fill="ivory" d="M48 54Q50 34 76 39L87 41Q83 54 74 62Q52 72 48 54"/><path fill="#a04a21" d="M55 49a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M66 60a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M70 49a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/>' : ''}
  ${id === 4 ? '<path d="M63 37Q83 49 68 63L82 57Q81 75 94 77L110 79Q106 62 96 66L102 41Z" fill="#fff3d8"/>' : ''}
  ${id === 1 ? '<path d="M53 54l2 2m4-8l2 2m5 7l2 2m-13 6l1 1m16-13l1 1m16 2l1 1m6 11l1 1m5-12l1 1m5 8l2 1m13-5l1 1" stroke="#fff9ee" stroke-width="4" opacity=".67" stroke-linecap="round"/>' : ''}
  </g>
  <g class="poll">
  <path d="M96 45Q113 39 122 22Q135 5 152 14L155 29C143 31 149 64 137 73Q121 85 113 68" fill="${paint('fur')}"/>
  <path d="M114 51C126 37 147 29 142 54C141 74 119 83 115 68Z" fill="${paint('fur')}"/>
  <path d="M128 48Q134 42 140 39Q136 47 128 48M123 56Q116 64 122 73Q112 67 123 56M127 72Q140 67 140 53Q144 68 127 72" fill="${glow}" opacity=".77"/>
  <path d="M140 34Q137 50 123 61Q139 52 140 34M128 56Q116 66 127 73Q121 65 128 56" fill="${shade}" opacity=".58"/>
  <path d="M150 14C134 1 120 18 111 27S96 33 91 32Q97 39 108 36Q101 43 90 40Q99 49 116 40Q112 46 103 47C130 48 124 16 150 14" fill="${mane}"/>
  <path class="strand" d="M141 14C124 16 123 45 100 44Q125 47 127 31T144 15M132 13Q117 30 97 33Q116 34 132 13" fill="${lock}"/>
  <path d="M142 12C126 6 118 36 99 34M135 15Q126 18 120 31Q113 42 100 42M121 35Q115 44 108 45" fill="none" stroke="${glow}" stroke-width="1" opacity=".84"/>
  <path d="M143 12C127 10 129 45 100 44Q118 47 125 35Q117 48 109 49C137 48 134 14 150 16" fill="${mane}"/>
  <g class="strand">${strokes([
    'M143 10Q128 6 114 24T91 31',
    'M143 12C125 4 120 33 96 35',
    'M141 11C122 12 128 37 93 41',
    'M137 11C122 13 119 37 95 38',
    'M138 14Q132 16 127 27T105 44',
    'M139 13C131 20 123 40 104 42',
    'M146 13C128 13 134 42 110 46',
    'M140 15C131 24 132 45 107 48',
    'M145 14C130 21 137 44 120 46',
    'M141 15Q134 20 131 32',
  ])}</g>
  <path fill="${shade}" d="M152 16L161 3Q163 13 157 20M145 18Q139 13 141 1Q149 6 150 15"/>
  <path d="M143 5l4 9-3-3Z" fill="#ec9879"/>
  <path d="M140 20Q148 7 158 15Q164 17 166 27L178 41L168 50L153 39Q134 41 140 20" fill="${paint('fur')}" stroke="${shade}" stroke-width=".95"/>
  <path d="M140 20Q148 7 158 15Q164 17 166 27L178 41L168 50L153 39Q134 41 140 20" fill="${paint('shine')}" opacity=".4"/>
  <path d="M143 25Q141 36 153 38Q141 40 143 25M154 34Q157 38 165 41L159 36" fill="${shade}"/>
  <path d="M144 22Q146 19 149 19Q141 33 151 36Q143 34 144 22" fill="${glow}" opacity=".79"/>
  ${white ? '<path fill="#fff4dd" d="M155 16Q163 18 165 27L177 41L170 43L161 27L160 23L156 21Z"/>' : star ? '<path fill="ivory" d="M159 17l5 4-2 6-4-4Z"/>' : ''}
  <path fill="${mane}" d="M141 14Q159 7 169 21Q160 16 157 19L161 20Q153 23 146 16L138 25Z"/>
  ${strokes(['M141 17Q149 8 165 17', 'M149 14Q157 14 161 17', 'M140 22Q145 16 155 18', 'M150 16Q153 18 158 18'])}
  <path d="M148 22Q153 17 157 22Q153 20 148 22" fill="${shade}"/>
  <g class="eye" transform="translate(154 27)"><g class="lid">${eye}</g></g>
  <path d="M166 39Q174 35 180 41C185 47 176 55 168 51Q163 46 166 39" fill="${paint('snout')}"/>
  <path d="M166 40Q174 35 180 42Q174 40 170 46Z" fill="#f3b49a" opacity=".45"/>
  <path d="M172 43Q175 37 179 42Q175 39 172 43M166 45Q169 52 178 48Q169 55 166 45" fill="#f6c4a4"/>
  <ellipse cx="176" cy="42.5" rx="2.6" ry="1.9" fill="#20141a"/><path d="M166 45Q171 50 178 47" fill="none" stroke="#271822" stroke-width="1.2"/>
  ${id === 0 && !gear?.[2] ? '<path d="M127 39l3 -4 1 4 4 2-4 2 2 6-4-4-4 3 2-6-4-1Z" fill="#15897d" stroke="#03493e" stroke-width=".45"/><circle cx="129" cy="41" r="1.6" fill="#ffcf60"/>' : ''}
  ${gear?.[2] ? ribbon(125, 27, gear[2]) : ''}
  </g>
  <g class="back">${gear && view !== 'brush' && view !== 'stall' ? saddle(gear) : ''}</g>
  <g class="front" opacity="0">
  <ellipse cx="100" cy="50" rx="21" ry="30" fill="${paint('fur')}"/>
  <path d="M88 24L85 3Q95 9 95 17H105Q105 9 115 3L112 24" fill="${shade}"/>
  <path d="M84 26Q100 1 116 26L109 54H91Z" fill="${paint('fur')}"/>
  <path d="M84 22Q91 5 113 16L102 17L92 28L94 20Z" fill="${mane}"/>
  ${white || star ? `<path fill="ivory" d="M97 22L103 22L102 ${star ? 30 : 47}H99Z"/>` : ''}
  <g transform="translate(89 31) scale(.8)">${eye}</g><g transform="translate(111 31) scale(-.8 .8)">${eye}</g>
  <ellipse cx="100" cy="51" rx="11" ry="7" fill="${paint('snout')}"/><circle cx="94" cy="50" r="2"/><circle cx="106" cy="50" r="2"/>
  </g></svg>`
}
const unit = (x) => Math.max(0, Math.min(1, x))
const smooth = (x) => unit(x) ** 2 * (3 - 2 * unit(x))
// Each foot stays at its previous ground coordinate until its own swing phase.
function pose(node, time, { distance = 0, progress = 0, turn = 0, left = false, grass = 0 } = {}) {
  const q = (k) => node.querySelector('.' + k)
  const dir = left ? -1 : 1,
    yaw = dir * Math.cos(turn * Math.PI),
    side = Math.abs(yaw)
  const facing = yaw < 0 ? -1 : 1
  const width = 0.44 + 0.56 * side
  const body = `translate(100 0) scale(${facing * width} 1) translate(-100 0)`
  q('poll').setAttribute(
    'transform',
    `translate(${100 + 21 * yaw} 56) scale(${facing * (0.35 + 0.65 * side)} 1) rotate(${grass * 96 + (1 - side) * 18 + 2 * Math.sin(time * 3)}) translate(-121 -56)`,
  )
  q('tail').setAttribute('transform', body + ` rotate(${Math.sin(time * 2) * 6} 53 50)`)
  // During a rest only the neck and tail need fresh coordinates.
  const svg = node.querySelector('svg')
  const stance = progress + ':' + yaw
  if (svg.lastStance === stance) return
  svg.lastStance = stance
  for (const part of ['barrel', 'quarters', 'back']) q(part).setAttribute('transform', body)
  q('shade').setAttribute('rx', 66 * width)
  const lateral = side > 0.43 ? 1 : 0
  for (const part of ['quarters', 'tail', 'back'])
    q(part).setAttribute('opacity', smooth((side - 0.1) / 0.4))
  q('poll').setAttribute('opacity', lateral)
  q('front').setAttribute('opacity', 1 - lateral)
  q('front').setAttribute('transform', `translate(${yaw * 48} 0) rotate(${-yaw * 12} 100 48)`)
  const strides = Math.max(1, Math.round(distance / 34)),
    travel = progress * strides
  node.querySelectorAll('.limb').forEach((leg, i) => {
    const fore = i % 2,
      near = i >= 2
    const x = fore ? 130 : 60,
      off = near ? 6 : -6
    const stride = Math.floor(travel),
      start = [0.4, 0.6, 0, 0.2][i]
    const swing = unit((travel - stride - start) / 0.4)
    const shift = (distance * (stride + smooth(swing) - travel)) / strides
    // During a pivot each hoof advances around the centre in six short steps.
    const pivot = turn * 6,
      part = Math.floor(pivot),
      step = unit((pivot - part - start) / 0.4)
    const angle = ((part + smooth(step)) * Math.PI) / 6
    const fx = 100 + dir * ((x - 100) * Math.cos(angle) + off + shift)
    const lift = Math.sin(Math.PI * (turn ? step : swing))
    const fy = (near ? 120 : 117) - lift * (turn ? 6 : 11)
    const hip = 100 + (x - 100) * yaw + off * (1 - side)
    const k = (hip + fx) / 2 + facing * (fore ? 2 + lift * 9 : -7 - lift * 4),
      y = 91 - lift * 5
    leg.children[0].setAttribute(
      'd',
      `M${hip - 9} 65 Q${hip - 6} 77 ${k - 3.5} ${y - 3} Q${k - 4} ${y} ${k - 2.6} ${y + 4} L${fx - 2.6} ${fy - 5} h5.2 L${k + 2.6} ${y + 4} Q${k + 4} ${y} ${k + 3.5} ${y - 3} Q${hip + 8} 78 ${hip + 9} 65Z`,
    )
    leg.children[1].setAttribute('transform', `translate(${fx} ${fy}) scale(${facing} 1)`)
  })
}
