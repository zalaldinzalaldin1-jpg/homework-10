function kitobKutubxonasi() {
  const kitoblar = new Map(); 
  let hozirgiId = 1;

  return {
    qoshish(kitob) {
      const id = hozirgiId++;
      kitoblar.set(id, { id, ...kitob });
      return id;
    },

    topish(id) {
      return kitoblar.get(id) || null;
    },

    barcha() {
      return Array.from(kitoblar.values());
    },

    muallifBoyicha(muallif) {
      return Array.from(kitoblar.values()).filter(kitob => kitob.muallif === muallif);
    },

    oqilganlar() {
      return Array.from(kitoblar.values()).filter(kitob => kitob.oqilgan === true);
    },

    ochirish(id) {
      return kitoblar.delete(id);
    },

    barchaOchir() {
      kitoblar.clear();
    }
  };
}

const kutubxona = kitobKutubxonasi();

const id1 = kutubxona.qoshish({
  nomi: 'Xobbit',
  muallif: 'J.R.R. Tolkien',
  oqilgan: false
});

const id2 = kutubxona.qoshish({
  nomi: '1984',
  muallif: 'George Orwell',
  oqilgan: true
});

const id3 = kutubxona.qoshish({
  nomi: 'Uzuklar hukmdori',
  muallif: 'J.R.R. Tolkien',
  oqilgan: true
});

console.log(' barcha kitoblar:', kutubxona.barcha());

console.log(` ID ${id1} dagi kitob:`, kutubxona.topish(id1));

console.log(' tolkien kitoblari:', kutubxona.muallifBoyicha('J.R.R. Tolkien'));

console.log(' oqilgan kitoblar:', kutubxona.oqilganlar());

kutubxona.ochirish(id2);
console.log(' bitta kitob ochirildi:', kutubxona.barcha());

kutubxona.barchaOchir();
console.log(' barcha kitoblar ochirildi:', kutubxona.barcha());
