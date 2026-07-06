// ============================================================
// SONNO SAYT MƏLUMATLARI
// Bu fayl saytın bütün redaktə edilə bilən mətn/məhsul/əlaqə
// məlumatlarını saxlayır. admin.html vasitəsilə redaktə edib
// yenidən yükləyə bilərsiniz.
// ============================================================
window.SONNO_DATA = {
  hero: {
    kicker: "Premium Mebel Platforması",
    titlePart1: "Rahatlığın",
    titleEm: "yeni",
    titlePart2: "forması.",
    lead: "SONNO — divan, kreslo, stul, masa, şkaf və mətbəx mebellərini interaktiv 3D formatda kəşf edin. Hər detalı özünüz seçin.",
    stat1: { value: "7 000 m²", label: "İstehsal sahəsi" },
    stat2: { value: "70+", label: "Mütəxəssis" },
    stat3: { value: "2022", label: "Bakıda quruldu" }
  },

  about: {
    title: "Etibarlı miqyasda premium istehsal",
    text: "SONNO 2022-ci ildən Bakıda fəaliyyət göstərən müasir yeni nəsil mebel istehsalçısıdır. Yumşaq mebel istehsalına ixtisaslaşmış komandamız korporativ və layihə əsaslı sifarişlər üçün sabit keyfiyyət və böyük həcmli istehsal gücü təmin edir.",
    stat1: { value: "7 000 m²", label: "İstehsal sahəsi" },
    stat2: { value: "70+", label: "Peşəkar mütəxəssis" },
    stat3: { value: "1 800+", label: "Aylıq məhsul tutumu" }
  },

  contact: {
    address: "Rəşid Behbudov 77A, Bakı, Azərbaycan",
    phone: "+99 499 360 06 56",
    phoneHref: "+994993600656",
    email: "info@sonno.az",
    web: "www.sonno.az"
  },

  // Hər məhsulun image sahəsi ya CSS class (ph-1..ph-4 — rəngli placeholder),
  // ya da real şəkil (data:image/... base64) ola bilər. Admin paneldən şəkil
  // yükləyəndə avtomatik base64 kimi saxlanılır.
  products: [
    { id: "leandra",    name: "Leandra",    category: "kreslo", price: "",  desc: "Bej rəngli, premium süngər",        image: "ph-1" },
    { id: "flora",      name: "Flora",      category: "stul",   price: "",  desc: "Bej rəngli, davamlı karkas",         image: "ph-2" },
    { id: "nova-modul", name: "Nova Modul", category: "divan",  price: "",  desc: "3 oturacaqlı, modul sistem",         image: "ph-3" },
    { id: "terra",      name: "Terra",      category: "masa",   price: "",  desc: "Massiv ağac üzlük",                  image: "ph-4" },
    { id: "cubo",       name: "Cubo",       category: "skaf",   price: "",  desc: "Modul saxlama sistemi",              image: "ph-1" },
    { id: "linea",      name: "Linea",      category: "metbex", price: "",  desc: "Tam mətbəx dəsti",                   image: "ph-2" },
    { id: "dune",       name: "Dune",       category: "kreslo", price: "",  desc: "Yumşaq xətli, geniş oturacaq",       image: "ph-3" },
    { id: "serene",     name: "Serene",     category: "divan",  price: "",  desc: "Küncdə divan, L-forma",              image: "ph-4" },
    { id: "bento",      name: "Bento",      category: "stul",   price: "",  desc: "Yemək otağı üçün stul dəsti",        image: "ph-1" }
  ]
};
