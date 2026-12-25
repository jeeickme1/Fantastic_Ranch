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
  const dapple = (x, y, n) =>
    Array.from(
      { length: n },
      (_, i) =>
        `<ellipse cx="${x + 3.7 * (i % 5) + 0.9 * Math.sin(5 * i)}" cy="${y + 4 * Math.floor(i / 5) + 2 * Math.cos(i)}" rx="${1.5 + 0.6 * Math.sin(i)}" ry="1.6"/>`,
    ).join('')
  const legs = [0, 1, 2, 3].map(
    (i) =>
      `<g class="limb" fill="${paint(i < 2 ? 'far' : 'leg')}" stroke="${shade}" stroke-width=".6" stroke-linejoin="round"><path/><g><path fill="${[0, 3, 4, 6].includes(id) ? '#fff2d6' : shade}" d="M-2.2 -13Q.3 -11 2.2 -14L2.6 -11Q2 -9 4 -5L-2.8 -4Q-4 -9-2.2 -13Z"/><path d="M-3 -5Q0 -7 4 -5L7 -.6Q3 1 -4 0Z" fill="#36252a" stroke="#291d25"/><path d="M-2 -4l5 -.4 1 1-6 .5" fill="#a88a78" stroke="none"/></g><path fill="none" stroke="${glow}" stroke-width=".95" opacity="${i < 2 ? 0.18 : 0.5}"/></g>`,
  )
  const white = [0, 4, 5].includes(id)
  const star = [2, 6].includes(id)
  const eye = `<path fill="${shade}" opacity=".72" d="M-7 0Q-2 -10 6 -1Q-1 -5 -7 0M-5 4Q1 8 5 2Q1 6 -5 4"/>
 <path d="M-8 -5Q-4 -1 -2 -5Q4 -6 6 2Q0 -5 -8 -5" fill="#391d21"/>
 <path d="M-6 -1Q-1 -5 4 0Q2 5 -4 2" fill="#fff3d4"/><ellipse rx="3.3" ry="3.4" fill="#281927"/><path d="M-3 1Q0 3 3 0Q1 5 -3 1" fill="#eb9232"/><circle cx="1" cy="-1.6" r="1.25" fill="white"/><circle cx="-1.5" cy="1" r=".55" fill="#ffdeb3"/>`
  // Fine locks follow the curves of the mane and the mobile tail.
  const strokes = (lines) =>
    lines
      .map(
        (d, i) =>
          `<path d="${d}" fill="none" stroke="${[glow, hair, lock][i % 3]}" stroke-width="${[0.65, 0.85, 1.3][i % 3]}" stroke-linecap="round" opacity=".8"/>`,
      )
      .join('')
  const model = s.herd.find((x) => x.id === id)
  const gear = equipment ?? model?.gear
  const mane = paint('mane')
  return `<svg data-age="${model ? phase(model) : 2}" viewBox="0 0 200 130" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <defs>${gradient('fur', [glow, coat, coat, shade], true) + gradient('far', [shade, shade, '#3b2530']) + gradient('leg', [coat, coat, shade, coat, shade]) + gradient('mane', [hair, lock, hair, lock, hair]) + gradient('snout', [white ? '#f1bea6' : '#b29487', '#725056', '#34242e'], true)}<radialGradient id="${prefix}light"><stop stop-color="#fff5c9"/><stop offset="1" stop-color="#fff5c9" stop-opacity="0"/></radialGradient></defs>
  <ellipse class="shade" cx="100" cy="119" rx="66" ry="5.6" fill="#372007" opacity=".32"/>
  <g class="tail">
  <path d="M58 44C34 28 17 45 21 63C24 79 15 77 13 89C11 102 27 99 14 111Q35 108 32 92C28 82 48 78 39 61Q33 49 56 56Z" fill="${mane}" stroke="${hair}" stroke-width=".7"/>
  <path fill="${mane}" d="M52 42C16 26 23 62 17 65Q9 70 14 80C12 66 29 71 26 55Q29 37 52 42M43 49C24 60 51 71 34 85Q25 92 33 101C30 88 47 89 43 70Q39 50 50 54Z"/>
  <g class="strand">${strokes([
    'M56 42C40 30 18 42 23 62S10 78 15 94',
    'M49 40C26 36 27 50 30 66S12 83 21 98Q24 103 16 108',
    'M51 46C27 36 23 52 27 66Q30 74 21 81',
    'M48 42C21 40 41 61 33 73S18 83 24 99Q25 105 19 108',
    'M54 50C20 42 45 69 36 79Q18 99 28 105',
    'M29 79C11 94 32 98 18 109',
    'M47 48C19 46 54 72 30 85Q23 92 29 99',
    'M51 38C36 32 19 42 20 57Q21 65 15 67',
    'M42 54C36 63 53 74 34 87',
    'M40 43C21 42 29 61 23 68',
  ])}</g></g>
  ${legs[0] + legs[1]}
  <g class="barrel">
  <path d="M47 58C44 39 58 31 73 35C95 42 102 42 118 36C143 26 158 65 133 74C100 84 89 70 73 71L59 75Q48 71 47 58Z" fill="${paint('fur')}" stroke="${shade}" stroke-width=".84"/>
  <path d="M55 39Q68 30 82 40Q95 45 118 38Q104 49 74 40Q66 36 55 39" fill="${glow}" opacity=".7"/>
  <ellipse cx="94" cy="48" rx="31" ry="9" fill="${paint('light')}" opacity=".36"/>
  <path d="M72 73Q80 66 96 73Q77 57 77 47Q79 67 114 76Q94 77 72 73" fill="${shade}" opacity=".46"/>
  <path fill="${glow}" opacity=".13" d="M89 47Q85 56 96 66Q83 58 89 47M97 46Q94 57 103 68Q92 58 97 46M105 44Q101 56 110 67Q99 59 105 44"/>
  </g>
  ${legs[2] + legs[3]}
  <g class="quarters">
  <path d="M47 56C45 35 65 28 77 40Q86 55 72 65Q62 71 60 81Q46 73 47 56" fill="${paint('fur')}"/>
  <ellipse cx="61" cy="43" rx="14" ry="7" fill="${paint('light')}" opacity=".36" transform="rotate(-16 61 43)"/>
  <path d="M48 57Q49 36 65 36Q52 39 48 57M51 60Q55 74 70 59Q57 69 56 77Q51 72 51 60M71 38Q89 52 66 67Q86 49 71 38" fill="${shade}" opacity=".65"/>
  <path d="M49 50Q56 28 74 40Q56 33 49 50M63 66Q78 55 77 48Q80 59 63 66" fill="${glow}"/>
  ${id === 6 ? `<path fill="ivory" d="M48 54Q48 31 72 35L89 40Q84 54 74 62Q52 72 48 54"/><g fill="#a04a21">${dapple(55, 43, 17)}</g>` : ''}
  ${id === 4 ? '<path d="M63 35Q83 49 68 63L82 57Q81 70 94 74L110 77Q106 62 96 66L102 41Z" fill="#fff3d8"/>' : ''}
  ${id === 1 ? `<g fill="#fffcf0" opacity=".62">${dapple(55, 41, 20) + dapple(78, 48, 13) + dapple(97, 50, 12)}</g>` : ''}
  </g>
  <g class="poll">
  <path d="M98 41C119 33 118 5 148 12L152 27C141 36 153 67 131 75Q109 78 110 57" fill="${paint('fur')}"/>
  <path d="M110 41C121 36 123 9 147 12Q131 13 130 29Q126 43 110 41" fill="${glow}" opacity=".6"/>
  <path d="M142 27Q147 48 126 60Q138 53 142 47Q142 67 128 72Q152 67 146 40L150 32Z" fill="${shade}" opacity=".65"/>
  <ellipse fill="${paint('light')}" opacity=".29" cx="131" cy="53" rx="13" ry="22" transform="rotate(32 131 53)"/>
  <path d="M115 53Q111 71 129 75C120 70 119 61 128 55Q116 59 115 53M124 59Q115 65 124 72Q120 65 124 59" fill="${shade}" opacity=".57"/>
  <path d="M123 56Q134 49 139 33Q140 47 123 56M127 71Q138 65 141 52Q142 67 127 71" fill="${glow}" opacity=".48"/>
  ${id === 4 ? '<path d="M107 39L124 25L135 21Q141 42 123 49L118 66Q115 73 103 75L101 61Z" fill="#fff3d8"/>' : ''}
  ${
    id === 7
      ? `<path fill="#412617" d="M101 41L117 15Q129 0 145 9L125 36Z"/><path fill="#ffefc2" d="M99 40Q118 7 141 11L129 23L127 18L125 28L122 24L116 34L116 30Z"/>`
      : `<path d="M147 13C131 0 120 18 115 24C106 35 94 27 91 40Q97 33 104 37Q100 44 89 43Q98 52 111 42Q111 49 103 51Q118 51 119 43Q127 47 128 53Q134 42 129 36Q130 30 134 29Q137 39 134 45Q143 41 140 28Q137 20 147 13" fill="${mane}" stroke="${hair}" stroke-width=".58"/>
   <g class="strand">${strokes([
     'M141 10C119 3 120 32 102 31Q92 32 91 37',
     'M138 12C122 12 121 32 111 33S94 33 93 39',
     'M132 13C115 20 126 36 96 43',
     'M137 11C120 14 120 43 103 37',
     'M132 15Q123 20 121 31C117 43 107 34 95 43',
     'M141 13C120 14 132 41 107 45',
     'M134 15C125 22 128 35 116 38S107 49 95 46',
     'M139 13C123 22 135 36 111 48',
     'M142 12C116 36 136 33 129 50',
     'M140 14Q128 23 128 37T122 43',
     'M142 14Q132 19 135 30T134 44',
     'M145 11Q135 7 128 12',
     'M139 13C126 28 126 40 109 40Q102 40 99 44',
   ])}</g>`
  }
  ${id === 1 ? `<g fill="#fffdf7" opacity=".6">${dapple(120, 49, 12)}</g>` : ''}
  <g class="ears" fill="${paint('fur')}" stroke="${shade}" stroke-width=".8">
   <path d="M151 15Q154 7 161 2Q163 11 157 19M145 19Q137 15 139 1Q148 7 149 15"/>
   <path d="M141 5L147 15Q142 14 141 5M158 8L155 15L159 11" fill="#ec9879" stroke-width=".4"/>
  </g>
  <path d="M139 19Q144 8 157 14Q164 17 165 27Q167 33 174 40L165 49L151 38Q135 39 139 19Z" fill="${paint('fur')}" stroke="${shade}" stroke-width=".85"/>
  <path d="M140 24Q142 38 151 37Q141 39 140 24M153 34Q157 39 164 41L158 35" fill="${shade}"/>
  <ellipse cx="145" cy="27" rx="6" ry="9" fill="${paint('light')}" opacity=".57"/>
  ${white ? '<path fill="#fff4dd" d="M154 16Q162 17 164 27L174 41L166 44L160 29L160 23L155 21Z"/>' : star ? '<path fill="ivory" d="M157 17l5 4-2 6-4-4Z"/>' : ''}
  <path fill="${mane}" d="M139 16C151 4 168 17 170 10Q170 20 157 17Q162 22 168 21Q162 26 153 18Q145 13 140 27L140 21L134 26Z"/>
  ${strokes(['M139 17Q147 9 157 14T169 14', 'M149 14Q157 16 160 19', 'M138 21Q146 11 155 18', 'M150 15Q157 15 162 21'])}
  <path d="M147 22Q153 17 157 22Q153 20 147 22" fill="${shade}"/>
  <g class="eye" transform="translate(153 26) scale(.88)"><g class="lid">${eye}</g></g>
  <path d="M161 40Q167 35 175 40C181 46 174 54 166 51Q161 48 161 40" fill="${paint('snout')}"/>
  <path d="M161 45Q165 50 174 47Q166 53 161 45" fill="#f3b49a"/>
  <path class="breath" d="M169 44Q171 38 175 42Q176 45 172 44Z" fill="#27151b"/>
  <path d="M161 44Q166 49 174 47" fill="none" stroke="#291723" stroke-width=".9"/>
  ${
    id === 0 && !gear?.[2]
      ? `<g fill="#ffe4af" stroke="#78422c" stroke-width=".5"><circle cx="132" cy="25" r="1.6"/><circle cx="130" cy="30" r="1.5"/><circle cx="129" cy="35" r="1.5"/></g>
  <path d="M127 39l3 -4 1 4 4 2-4 2 2 6-4-4-4 3 2-6-4-1Z" fill="#15897d" stroke="#03493e" stroke-width=".45"/><circle cx="129" cy="41" r="1.6" fill="#ffcf60"/>`
      : ''
  }
  ${gear?.[2] ? ribbon(125, 27, gear[2]) : ''}
  </g>
  <g class="back">${gear && view !== 'brush' && view !== 'stall' ? saddle(gear) : ''}</g>
  <g class="front" opacity="0">
  <ellipse cx="100" cy="50" rx="21" ry="30" fill="${paint('fur')}"/>
  <path d="M88 24L85 3Q95 9 95 17H105Q105 9 115 3L112 24" fill="${shade}"/>
  <path d="M84 26Q100 1 116 26Q115 37 110 43L109 54H91L90 43Q85 38 84 26Z" fill="${paint('fur')}"/>
  <path d="M84 22Q91 5 113 16L102 17L92 28L94 20Z" fill="${mane}"/>
  ${white || star ? `<path fill="ivory" d="M97 22L103 22L102 ${star ? 30 : 47}H99Z"/>` : ''}
  <path d="M88 25Q92 20 96 26M104 26Q108 20 112 25" stroke="${shade}" fill="none" stroke-width="1.25"/>
  <path fill="${mane}" d="M91 18Q102 7 110 19L103 16L100 23L98 18L91 25"/>
  <g transform="translate(89 31) scale(.8)">${eye}</g><g transform="translate(111 31) scale(-.8 .8)">${eye}</g>
  <ellipse cx="100" cy="51" rx="11" ry="7" fill="${paint('snout')}"/><circle cx="94" cy="50" r="2"/><circle cx="106" cy="50" r="2"/>
  </g></svg>`
}
const unit = (x) => Math.max(0, Math.min(1, x))
const smooth = (x) => unit(x) ** 2 * (3 - 2 * unit(x))
// The four legs keep independent contact and swing phases. A stride covers a
// fixed distance, so speed changes do not drag a planted foot over the ground.
const gaits = [
  { name: 'Schritt', beat: [0.5, 0.75, 0, 0.25], swing: 0.35, length: 35, lift: 10, beats: 2 },
  { name: 'Trab', beat: [0.5, 0, 0, 0.5], swing: 0.55, length: 49, lift: 16, beats: 2 },
  { name: 'Galopp', beat: [0, 0.24, 0.24, 0.48], swing: 0.64, length: 66, lift: 21, beats: 1 },
]
function pose(
  node,
  time,
  { distance = 0, progress = 0, turn = 0, left = false, grass = 0, gait = 0, loop = false } = {},
) {
  const svg = node.querySelector('svg')
  if (!svg.parts) {
    svg.parts = Object.fromEntries(
      ['poll', 'tail', 'barrel', 'quarters', 'back', 'front', 'shade'].map((k) => [
        k,
        svg.querySelector('.' + k),
      ]),
    )
    svg.feet = svg.querySelectorAll('.limb')
  }
  // Younger horses have a shorter barrel and proportionately longer legs.
  const length = [0.82, 0.93, 1, 0.98][svg.dataset.age]
  const depth = [0.78, 0.9, 1, 1.04][svg.dataset.age]
  const p = svg.parts,
    dir = left ? -1 : 1,
    yaw = dir * Math.cos(turn * Math.PI),
    side = Math.abs(yaw)
  const facing = yaw < 0 ? -1 : 1,
    width = (0.43 + 0.57 * side) * length
  const pace = gaits[gait],
    strides = Math.max(1, Math.round(distance / pace.length))
  const travel = progress * strides,
    cycle = travel % 1,
    angle = 2 * Math.PI * cycle
  const moving = loop ? 1 : Math.min(1, progress * 8, (1 - progress) * 8)
  const bounce = moving * (1 - Math.cos(angle * pace.beats)) * [0.65, 1.35, 2.4][gait]
  const pitch = moving * Math.sin(angle) * [0.75, 1, 3][gait]
  const body = `translate(100 ${55 - bounce}) scale(${facing * width} ${depth}) rotate(${pitch}) translate(-100 -55)`
  const nod =
    grass * 96 +
    (1 - side) * 18 +
    1.6 * Math.sin(time * 2.7) +
    moving * Math.sin(angle * pace.beats) * 2
  p.poll.setAttribute(
    'transform',
    `translate(${100 + 21 * yaw * length} ${56 - bounce + pitch * 0.37}) scale(${facing * (0.35 + 0.65 * side)} 1) rotate(${nod}) translate(-121 -56)`,
  )
  p.tail.setAttribute(
    'transform',
    body +
      ` rotate(${Math.sin(time * 2) * 4 + moving * (4 + gait * 6 + Math.sin(angle - 0.6) * 3)} 53 50)`,
  )
  const stance = progress + ':' + yaw + ':' + gait
  if (svg.lastStance === stance) return
  svg.lastStance = stance
  for (const part of [p.barrel, p.quarters, p.back]) part.setAttribute('transform', body)
  p.shade.setAttribute('rx', 64 * width - bounce)
  const lateral = smooth((side - 0.32) / 0.2)
  for (const part of [p.quarters, p.tail, p.back, p.poll]) part.setAttribute('opacity', lateral)
  p.front.setAttribute('opacity', 1 - lateral)
  p.front.setAttribute('transform', `translate(${yaw * 48} 0) rotate(${-yaw * 12} 100 48)`)
  svg.feet.forEach((leg, i) => {
    const fore = i % 2,
      near = i >= 2,
      x = 100 + (fore ? 30 : -40) * length,
      off = near ? 6 : -6
    // A stationary pose is reached at each end of a finite walk.
    const start = pace.beat[i] * (loop ? 1 : (1 - pace.swing) / 0.75)
    const phase = loop ? (cycle + 1 - start) % 1 : cycle - start
    const swing = unit(phase / pace.swing)
    const shift = loop
      ? pace.length * (smooth(swing) - phase - (1 - pace.swing) / 2)
      : (distance / strides) * (smooth(swing) - cycle)
    const pivot = turn * 6,
      part = Math.floor(pivot),
      step = unit((pivot - part - gaits[0].beat[i] * 0.8) / 0.4)
    const arc = ((part + smooth(step)) * Math.PI) / 6
    const fx =
      100 + dir * ((x - 100 + off) * Math.cos(arc) + shift) + (near ? 1 : -1) * 8 * Math.sin(arc)
    const lift = Math.sin(Math.PI * (turn ? step : swing))
    const fy = (near ? 120 : 117) - lift * (turn ? 6 : pace.lift)
    const hip = 100 + (x - 100) * yaw + (near ? 1 : -1) * 8 * (1 - side)
    const top = 55 + 6 * depth - bounce + (x - 100) * pitch * 0.017
    const k = hip + (fx - hip) * 0.48 + facing * (fore ? 2 + lift * 10 : -7 - lift * 4)
    const y = top + (fy - top) * 0.49 - lift * 1.6
    const ankle = fx - facing * (1.4 + lift * 2)
    leg.children[0].setAttribute(
      'd',
      `M${hip - 8} ${top}Q${hip - 6} ${top + 13} ${k - 3.1} ${y - 3} Q${k - 4} ${y} ${k - 2.2} ${y + 4}L${ankle - 2} ${fy - 13} Q${ankle - 3.4} ${fy - 9} ${fx - 2.4} ${fy - 5}h5 Q${ankle + 3} ${fy - 10} ${ankle + 2} ${fy - 13}L${k + 2.2} ${y + 4}Q${k + 4} ${y} ${k + 3.1} ${y - 3}Q${hip + 6} ${top + 13} ${hip + 8} ${top}Z`,
    )
    leg.children[1].setAttribute(
      'transform',
      `translate(${fx} ${fy}) scale(${facing} 1) rotate(${lift * 23})`,
    )
    leg.children[2].setAttribute('d', `M${k + 1} ${y - 2}l.4 3L${ankle + 1} ${fy - 14}`)
  })
}
