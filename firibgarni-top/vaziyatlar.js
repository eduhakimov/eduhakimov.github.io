/* Vaziyatlar tuzilmasi. Matnlar til/*.js da, kalit bir xil. (c) Hakimov B.M.
   a: aldovmi, z: hikoyada yo'qotiladigan pul (ming so'm), b: 1-, 2-, 3-belgining turi,
   e: ekranlar [turi, bo'laklar turi]. Matn massivida birinchi ikki qator sarlavha, qolganlari shu bo'laklar.
   Bo'laklar: s xat mavzusi, m xabar, o o'zimizning javob, l havola, f fayl, v ovozli xabar, d qo'ng'iroq yozuvi, i maydon, b tugma, q QR rasm */
(function () {
  'use strict';
  window.FT = { TIL: {}, KIM: ['buvi', 'jasur', 'dilnoza', 'anvar'], V: [
    { id: 's-blok', kim: 0, t: '08:12', a: 1, z: 900, b: ['shosh', 'havola', 'kod'], e: [['sms', 'ml'], ['page', 'mib']] },
    { id: 's-nafaqa', kim: 0, t: '08:40', a: 0, b: ['ishonch', 'ishonch', 'ishonch'], e: [['sms', 'mm']] },
    { id: 's-xizmat', kim: 0, t: '09:05', a: 1, z: 1200, b: ['shaxs', 'shosh', 'kod'], e: [['call', 'momm']] },
    { id: 's-nabira', kim: 0, t: '09:31', a: 1, z: 800, b: ['shaxs', 'shosh', 'pul'], e: [['chat', 'mvmom']] },
    { id: 's-klinika', kim: 0, t: '10:02', a: 0, b: ['ishonch', 'ishonch', 'ishonch'], e: [['call', 'mom']] },
    { id: 's-dori', kim: 0, t: '10:26', a: 1, z: 450, b: ['vada', 'shosh', 'pul'], e: [['page', 'mmmb']] },
    { id: 's-qizi', kim: 0, t: '10:50', a: 0, b: ['ishonch', 'ishonch', 'ishonch'], e: [['chat', 'momdm']] },

    { id: 'j-ovoz', kim: 1, t: '11:15', a: 1, z: 300, b: ['shaxs', 'havola', 'kod'], e: [['chat', 'mml'], ['page', 'mib']] },
    { id: 'j-kod', kim: 1, t: '11:40', a: 0, b: ['ishonch', 'ishonch', 'ishonch'], e: [['sms', 'mm']] },
    { id: 'j-ish', kim: 1, t: '12:10', a: 1, z: 600, b: ['shaxs', 'vada', 'pul'], e: [['chat', 'mmom']] },
    { id: 'j-yutuq', kim: 1, t: '12:35', a: 1, z: 250, b: ['vada', 'shosh', 'pul'], e: [['page', 'mmmb']] },
    { id: 'j-dars', kim: 1, t: '13:00', a: 0, b: ['ishonch', 'ishonch', 'ishonch'], e: [['mail', 'smmm']] },
    { id: 'j-rasm', kim: 1, t: '13:20', a: 1, z: 1500, b: ['shaxs', 'fayl', 'fayl'], e: [['chat', 'mfm']] },
    { id: 'j-oyin', kim: 1, t: '13:45', a: 1, z: 200, b: ['vada', 'kod', 'shosh'], e: [['chat', 'mmom']] },

    { id: 'd-xaridor', kim: 2, t: '14:10', a: 1, z: 1100, b: ['shaxs', 'havola', 'kod'], e: [['chat', 'momml'], ['page', 'mib']] },
    { id: 'd-kuryer', kim: 2, t: '14:30', a: 0, b: ['ishonch', 'ishonch', 'ishonch'], e: [['sms', 'mm']] },
    { id: 'd-sotuvchi', kim: 2, t: '15:05', a: 1, z: 700, b: ['vada', 'shaxs', 'pul'], e: [['chat', 'momm']] },
    { id: 'd-pochta', kim: 2, t: '15:40', a: 1, z: 400, b: ['shaxs', 'pul', 'havola'], e: [['sms', 'mml']] },
    { id: 'd-maktab', kim: 2, t: '16:05', a: 0, b: ['ishonch', 'ishonch', 'ishonch'], e: [['chat', 'mmm']] },
    { id: 'd-ijara', kim: 2, t: '16:30', a: 1, z: 1000, b: ['vada', 'shaxs', 'pul'], e: [['chat', 'momm']] },
    { id: 'd-hisobot', kim: 2, t: '17:00', a: 0, b: ['ishonch', 'ishonch', 'ishonch'], e: [['mail', 'smmm']] },

    { id: 'a-daromad', kim: 3, t: '18:20', a: 1, z: 2000, b: ['vada', 'shaxs', 'shosh'], e: [['page', 'mmmb']] },
    { id: 'a-bank', kim: 3, t: '18:45', a: 0, b: ['ishonch', 'ishonch', 'ishonch'], e: [['call', 'mmm']] },
    { id: 'a-rahbar', kim: 3, t: '19:10', a: 1, z: 1800, b: ['shaxs', 'shosh', 'pul'], e: [['chat', 'mmom']] },
    { id: 'a-jarima', kim: 3, t: '19:40', a: 1, z: 900, b: ['havola', 'shosh', 'fayl'], e: [['mail', 'smmf']] },
    { id: 'a-kirish', kim: 3, t: '20:05', a: 0, b: ['ishonch', 'ishonch', 'ishonch'], e: [['push', 'mmm']] },
    { id: 'a-qr', kim: 3, t: '20:30', a: 1, z: 350, b: ['shaxs', 'havola', 'kod'], e: [['kamera', 'mq'], ['page', 'mib']] },
    { id: 'a-qaytarish', kim: 3, t: '21:15', a: 1, z: 700, b: ['shaxs', 'vada', 'pul'], e: [['chat', 'mmom']] }
  ] };
})();
