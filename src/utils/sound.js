let ctx
let drone
const ac = () => (ctx ||= new (window.AudioContext || window.webkitAudioContext)())
function tone(freq, dur, type = 'sine', vol = 0.05, delay = 0) {
  try {
    const a = ac(); const o = a.createOscillator(); const g = a.createGain()
    o.type = type; o.frequency.value = freq
    const t = a.currentTime + delay
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.02)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur)
  } catch { /* audio unavailable */ }
}
export const sfx = {
  click: () => tone(520, 0.08, 'triangle', 0.04),
  next: () => tone(330, 0.2, 'sine', 0.04),
  select: () => { tone(440, 0.1, 'triangle', 0.05); tone(660, 0.14, 'triangle', 0.04, 0.07) },
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.4, 'sine', 0.06, i * 0.12)),
  lose: () => [330, 262, 196].forEach((f, i) => tone(f, 0.5, 'sawtooth', 0.03, i * 0.18)),
}
export function setMusic(on) {
  try {
    if (on && !drone) {
      const a = ac(); const g = a.createGain(); g.gain.value = 0.015
      const o1 = a.createOscillator(); const o2 = a.createOscillator()
      o1.frequency.value = 110; o2.frequency.value = 164.8; o1.type = o2.type = 'sine'
      o1.connect(g); o2.connect(g); g.connect(a.destination); o1.start(); o2.start()
      drone = { o1, o2, g }
    } else if (!on && drone) {
      drone.o1.stop(); drone.o2.stop(); drone = null
    }
  } catch { /* audio unavailable */ }
}
