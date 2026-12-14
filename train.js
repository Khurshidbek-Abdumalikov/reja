// const moment = require("moment");

// class Shop {
//   constructor(non, lagmon, cola) {
//     this.mahsulotlar = { non, lagmon, cola };
//   }

//   vaqt() {
//     return moment().format("HH:mm");
//   }

//   tekshirish(nomi, soni) {
//     if (!Object.hasOwn(this.mahsulotlar, nomi)) {
//       throw new Error(`${nomi} degan mahsulot yo'q!`);
//     }
//     if (!Number.isInteger(soni) || soni <= 0) {
//       throw new Error("Soni musbat butun son bo'lishi kerak!");
//     }
//   }

//   qoldiq() {
//     const { non, lagmon, cola } = this.mahsulotlar;
//     return `Hozir ${this.vaqt()}da ${non}ta non, ${lagmon}ta lagmon va ${cola}ta cola mavjud!`;
//   }

//   sotish(nomi, soni) {
//     this.tekshirish(nomi, soni);
//     if (this.mahsulotlar[nomi] < soni) {
//       throw new Error(`${nomi} yetarli emas! Qoldiq: ${this.mahsulotlar[nomi]}ta`);
//     }
//     this.mahsulotlar[nomi] -= soni;
//     console.log(`${this.vaqt()}da ${soni}ta ${nomi} sotildi.`);
//   }

//   qabul(nomi, soni) {
//     this.tekshirish(nomi, soni);
//     this.mahsulotlar[nomi] += soni;
//     console.log(`${this.vaqt()}da ${soni}ta ${nomi} qabul qilindi.`);
//   }
// }

// const shop = new Shop(4, 5, 2);
// console.log(shop.qoldiq());

// shop.sotish("non", 3);
// shop.qabul("cola", 4);
// console.log(shop.qoldiq());



function teskari(sa){
    const word = sa;
 const letters = word.split("");
 const flip = letters.reverse();
 const result = flip.join("");
 console.log(result);
}

teskari("salom ")