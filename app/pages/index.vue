<script setup lang="ts">
const { phase, numbers, reset } = useGame()
const { shoot, clear: clearPicks } = usePicks()
const sound = useSound()
const { embedded, start: startEmbed } = useEmbed()
onMounted(startEmbed)

const hint = computed(() => {
  switch (phase.value) {
    case 'ready': return 'ตั้งจิตอธิษฐาน แล้วกดเริ่มเขย่า'
    case 'shake': return 'เขย่ามือถือ หรือส่ายเมาส์ไปมา'
    case 'done': return embedded.value ? 'กดเพิ่มเลขเข้าโพย หรือกรอกเลขเอง แล้วกดแทง' : 'ได้เลขแล้ว แตะเพื่อเขย่าใหม่เพื่อขอเลขอีกครั้ง'
    default: return 'กำลังเปิดก้านเซียมซี...'
  }
})

// ใส่จากท้ายมาหน้า เพราะเลขที่เพิ่มล่าสุดจะอยู่หน้าสุดของชุด
function onConfirm() {
  for (const n of [...numbers.value].reverse()) shoot(n)
}

function onRestart() {
  sound.tap()
  clearPicks()
  reset()
}
</script>

<template>
  <div class="app">
    <SiamSee class="app__game" @confirm="onConfirm" />
    <div class="panel">
      <!-- กรอกเลขและแทงได้เมื่อฝังในเว็บหวยและเขย่าเสร็จแล้ว นอกนั้นมีแค่ข้อความสถานะ -->
      <NumberBar v-if="embedded && phase === 'done'" :hint="hint" can-restart @shoot="sound.tap()" @bet="sound.tap()" @restart="onRestart" />
      <p v-else class="status" role="status">{{ hint }}</p>
    </div>
  </div>
</template>

<style scoped>
.app {
  position: fixed;
  inset: 0;
  overflow: hidden;
  /* กว้างไม่เกินฉากเกม (สัดส่วน 1449:2576) แต่ไม่แคบจนปุ่มเบียดกัน */
  --frame: clamp(300px, calc(100dvh * 1449 / 2576), 480px);
  --bar-u: min(100vw, var(--frame));
  --btn-h: clamp(44px, calc(var(--bar-u) * 0.125), 56px);
  --bar-fs: clamp(0.875rem, calc(var(--bar-u) * 0.042), 1.125rem);
}
.app__game {
  height: 100%;
}
.panel {
  position: absolute;
  inset: auto 0 0;
  width: min(100%, var(--frame));
  margin: 0 auto;
}
.status {
  margin: 0;
  padding: 14px 12px calc(env(safe-area-inset-bottom) + 14px);
  border-radius: 16px;
  background: rgb(0 0 0 / 0.5);
  color: var(--beige);
  font-size: var(--bar-fs);
  text-align: center;
}
</style>
