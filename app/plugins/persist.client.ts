export default defineNuxtPlugin(() => {
  // ฝังในเว็บอื่น: เริ่มชุดเลขใหม่ทุกครั้งที่โหลด
  if (window.parent !== window) usePicks().clear()
})
