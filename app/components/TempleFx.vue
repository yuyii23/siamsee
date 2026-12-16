<script setup lang="ts">
import { mulberry32 } from '~/utils/rng'

// blurred = ฉากหลังถูกเบลอ (ช่วงแสดงเลข) จึงซ่อนส่วนที่เกาะกับภาพ เหลือแค่ละอองทองกับกลีบดอกไม้
defineProps<{ blurred: boolean }>()

// ตำแหน่งเป็น % ของภาพ bg.jpg ใช้เฉพาะ transform/opacity เพื่อให้ลื่นบนมือถือ
const rnd = mulberry32(7)
const LAMPS = [{ left: '23.1%', delay: '0s' }, { left: '77.1%', delay: '-1.7s' }]

const puffs = Array.from({ length: 9 }, (_, i) => ({
  left: `${72.5 + rnd() * 6}%`,
  '--sway': `${(i % 2 ? 1 : -1) * (2 + rnd() * 4)}cqw`,
  animationDelay: `${-i * 0.8}s`,
}))
const motes = Array.from({ length: 26 }, () => {
  const size = `${0.45 + rnd() * 0.6}cqw`
  return {
    left: `${rnd() * 100}%`,
    top: `${20 + rnd() * 70}%`,
    width: size,
    height: size,
    animationDuration: `${8 + rnd() * 9}s`,
    animationDelay: `${-rnd() * 17}s`,
  }
})
const petals = Array.from({ length: 7 }, (_, i) => ({
  left: `${4 + i * 14 + rnd() * 8}%`,
  '--drift': `${(rnd() - 0.5) * 30}cqw`,
  animationDuration: `${11 + rnd() * 7}s`,
  animationDelay: `${-rnd() * 18}s`,
}))
</script>

<template>
  <div class="fx" aria-hidden="true">
    <div class="scene-fx" :class="{ off: blurred }">
      <i class="beam beam--a" />
      <i class="beam beam--b" />
      <i v-for="l in LAMPS" :key="l.left" class="lamp" :style="{ left: l.left, animationDelay: l.delay }" />
      <i v-for="(p, i) in puffs" :key="i" class="puff" :style="p" />
    </div>
    <i v-for="(m, i) in motes" :key="i" class="mote" :style="m" />
    <i v-for="(p, i) in petals" :key="i" class="petal" :style="p" />
  </div>
</template>

<style scoped>
.fx, .scene-fx { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.scene-fx { transition: opacity 0.6s; }
.scene-fx.off { opacity: 0; }
i { position: absolute; display: block; }

/* ลำแดดจากซ้ายบน */
.beam {
  left: -25%;
  top: 22%;
  width: 115%;
  height: 11%;
  transform-origin: 0 50%;
  background: linear-gradient(90deg, rgb(255 226 150 / 0.55), transparent 85%);
  -webkit-mask: linear-gradient(transparent, #000 50%, transparent);
  mask: linear-gradient(transparent, #000 50%, transparent);
  mix-blend-mode: screen;
  opacity: 0.15;
  animation: beam 7s ease-in-out infinite alternate;
}
.beam--a { transform: rotate(30deg); }
.beam--b { top: 27%; height: 8%; transform: rotate(42deg); animation-duration: 5s; animation-delay: -2s; }
@keyframes beam { to { opacity: 0.9; } }

/* ไฟในโคม */
.lamp {
  top: 53.4%;
  width: 26cqw;
  height: 26cqw;
  margin: -13cqw 0 0 -13cqw;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(255 214 120 / 0.85), rgb(255 160 50 / 0.3) 40%, transparent);
  mix-blend-mode: screen;
  animation: flicker 3.4s ease-in-out infinite;
}
@keyframes flicker {
  0%, 100% { opacity: 0.5; transform: scale(0.94); }
  18% { opacity: 0.95; transform: scale(1.06); }
  30% { opacity: 0.6; transform: scale(0.97); }
  52% { opacity: 1; transform: scale(1.1); }
  70% { opacity: 0.55; transform: scale(0.95); }
  84% { opacity: 0.85; transform: scale(1.03); }
}

/* ควันธูป */
.puff {
  top: 52%;
  width: 9cqw;
  height: 12cqw;
  margin: -6cqw 0 0 -4.5cqw;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(245 240 232 / 0.55), rgb(245 240 232 / 0.2) 50%, transparent);
  opacity: 0;
  animation: smoke 7.2s linear infinite;
}
@keyframes smoke {
  0% { transform: translate(0, 4cqw) scale(0.25); opacity: 0; }
  15% { opacity: 0.8; }
  45% { transform: translate(var(--sway), -14cqw) scale(0.9); opacity: 0.55; }
  100% { transform: translate(calc(var(--sway) * -1), -44cqw) scale(2.2); opacity: 0; }
}

/* ละอองทอง */
.mote {
  border-radius: 50%;
  background: #fff3c4;
  box-shadow: 0 0 1.6cqw 0.4cqw rgb(255 205 90 / 0.8);
  opacity: 0;
  animation: float linear infinite;
}
@keyframes float {
  0% { transform: translate(0, 0); opacity: 0; }
  15% { opacity: 0.95; }
  85% { opacity: 0.6; }
  100% { transform: translate(7cqw, -30cqw); opacity: 0; }
}

/* กลีบดาวเรือง */
.petal {
  top: -4%;
  width: 2.6cqw;
  height: 1.8cqw;
  border-radius: 80% 10% 80% 30%;
  background: linear-gradient(135deg, #ffc63a, #ef8a12);
  animation: fall linear infinite;
}
@keyframes fall {
  0% { transform: translate(0, 0) rotate(0) rotateX(0); opacity: 0; }
  8% { opacity: 0.95; }
  50% { transform: translate(var(--drift), 80cqw) rotate(260deg) rotateX(180deg); }
  88% { opacity: 0.9; }
  100% { transform: translate(0, 165cqw) rotate(540deg) rotateX(400deg); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .beam, .lamp { animation: none; }
  .puff, .mote, .petal { display: none; }
}
</style>
