export type Lang = "tr" | "en";
export const LANGS: Lang[] = ["tr", "en"];
export const LANG_COOKIE = "lang";

const tr = {
  meta: {
    description: "Friends Pet Production - Evcil hayvan maması ve bakım ürünleri",
  },
  nav: {
    home: "Anasayfa",
    cat: "Kedi",
    dog: "Köpek",
    blog: "Blog",
    contact: "İletişim",
    dryFood: "Kuru Mamalar",
    wetFood: "Yaş Mamalar",
    catLitter: "Kedi Kumları",
    search: "Ürün Ara",
    noResults: "Sonuç bulunamadı",
  },
  footer: {
    phone: "Telefon",
    email: "Email",
    address: "Adres",
    approvalDate: "İşletme Onay Tarihi",
    approvalNo: "İşletme Onay Numarası",
    newsletter: "Bizden Haberdar Olun",
    rights: "Tüm Hakları Saklıdır. Friends 2026",
  },
  home: {
    friendshipTitle1: "Gerçek Dostluk,",
    friendshipTitle2: "Gerçek Bakım!",
    friendshipText1:
      "Friends ile patili dostun için sadece mama ve kum değil; sağlık, mutluluk ve güven alırsınız.",
    friendshipText2: "Doğal içerikler, kaliteli ürünler ve sevgi dolu bakım tek yerde:",
    friendshipText3: "Çünkü onlar evcil hayvan değil, ailenin bir parçası.",
    goToProducts: "ÜRÜNLERE GİT",
    features: [
      "Kemik ve diş\nsağlığını korur",
      "Parlak tüyler ve\nsağlıklı cilt",
      "Kolay\nsindirilebilir\nproteinler",
      "Vücut\nbağışıklığını\ndestekler",
      "Kalp ve göz\nsağlığını\ndestekler",
    ],
    bestChoice1: "Patili dostlarınız için",
    bestChoice2: "en iyi seçim",
    pillars: [
      {
        label: "Doğal İçerik",
        desc: "Katkısız formül, patili\ndostların sağlığı için\ngüvenle üretilir.",
      },
      {
        label: "Üstün Kalite",
        desc: "Her mama tanesi ve her\nkum tanesi kalite\nstandartlarına göre seçilir.",
      },
      {
        label: "Gerçek Güven",
        desc: "Veteriner onaylı ürünler,\niçiniz rahat etsin diye\nFriends'te.",
      },
    ],
    ourProducts: "Ürünlerimiz",
    dryFood: "KURU MAMALAR",
    wetFood: "YAŞ MAMALAR",
    catLitter: "KEDİ KUMLARI",
    dryFoodSlides: [
      "Somonlu\nKedi Maması",
      "Tavuklu Yavru\nKedi Maması",
      "Tavuklu\nKedi Maması",
    ],
    wetFoodSlides: [
      "Somonlu\nKedi Maması",
      "Tavuklu Yavru\nKedi Maması",
      "Tavuklu\nKedi Maması",
    ],
    litterSlides: ["Doğal\nKedi Kumu", "Lavanta\nKedi Kumu", "Bebek Pudrası\nKedi Kumu"],
    allPosts: "TÜM İÇERİKLER",
  },
  products: {
    catTitle: "Kedi Ürünleri",
    dogTitle: "Köpek Ürünleri",
    filters: "Filtreler",
    types: { kuru: "Kuru Mamalar", yas: "Yaş Mamalar", kum: "Kedi Kumları" },
    prevImage: "Önceki görsel",
    nextImage: "Sonraki görsel",
    accordion: {
      aciklama: "Ürün Açıklaması",
      icindekiler: "İçindekiler",
      analitikBilesenler: "Analitik Bileşenler",
      besleyiciIlaveler: "Besleyici İlaveler",
    },
    freeFrom: [
      "Patates\nİçermez",
      "Buğday\nİçermez",
      "Soya\nİçermez",
      "Kimyasal\nAroma\nİçermez",
      "Renklendirici\nİçermez",
      "Yapay\nTatlandırıcı\nİçermez",
    ],
    friendshipTitle1: "GERÇEK DOSTLUK,",
    friendshipTitle2: "GERÇEK BAKIM!",
    whyEyebrow: "Neden Friends?",
    whyTitle: "Az Tahıllı ve Sağlıklı Mama",
    whyText:
      "Sevimli dostlarımızın doğal yaşam şartlarına uygun şekilde beslenip, daha sağlıklı yaşayabilmeleri için beslenme uzmanlarımızla birlikte, tahıl oranı düşürülmüş hipoalerjenik özel bir formül hazırladık. Yüksek oranda sindirilebilir hayvansal protein kaynaklarına sahip Friends, sindirim ve alerji hassasiyetlerine karşı özel olarak geliştirilmiştir. Alerjik reaksiyonlarla ilişkili olan sığır eti, süt ürünleri, buğday, soya, patates, yapay tatlandırıcı, renklendirici, kimyasal aroma ve GDO içermez!",
    dogFoodAlt: "Köpek Maması",
    catFoodAlt: "Kedi Maması",
  },
  blog: {
    title: "Blog",
    description:
      "Kedi ve köpek beslenmesi, yaş mama ve kedi kumu hakkında Friends rehber yazıları.",
    allPosts: "← Tüm Yazılar",
  },
};

export type Dictionary = typeof tr;

const en: Dictionary = {
  meta: {
    description: "Friends Pet Production - Pet food and care products",
  },
  nav: {
    home: "Home",
    cat: "Cat",
    dog: "Dog",
    blog: "Blog",
    contact: "Contact",
    dryFood: "Dry Food",
    wetFood: "Wet Food",
    catLitter: "Cat Litter",
    search: "Search Products",
    noResults: "No products found",
  },
  footer: {
    phone: "Phone",
    email: "Email",
    address: "Address",
    approvalDate: "Business Approval Date",
    approvalNo: "Business Approval No",
    newsletter: "Stay in Touch",
    rights: "All Rights Reserved. Friends 2026",
  },
  home: {
    friendshipTitle1: "Real Friendship,",
    friendshipTitle2: "Real Care!",
    friendshipText1:
      "With Friends, your furry friend gets more than food and litter; you get health, happiness and trust.",
    friendshipText2: "Natural ingredients, quality products and loving care in one place:",
    friendshipText3: "Because they are not just pets, they are part of the family.",
    goToProducts: "VIEW PRODUCTS",
    features: [
      "Protects bone\nand dental health",
      "Shiny coat and\nhealthy skin",
      "Easily\ndigestible\nproteins",
      "Supports\nthe immune\nsystem",
      "Supports heart\nand eye\nhealth",
    ],
    bestChoice1: "The best choice for",
    bestChoice2: "your furry friends:",
    pillars: [
      {
        label: "Natural Ingredients",
        desc: "An additive-free formula,\nsafely made for the health\nof your furry friends.",
      },
      {
        label: "Superior Quality",
        desc: "Every kibble and every\nlitter grain is selected to\nmeet quality standards.",
      },
      {
        label: "Real Trust",
        desc: "Vet-approved products\nat Friends, for your\npeace of mind.",
      },
    ],
    ourProducts: "Our Products",
    dryFood: "DRY FOOD",
    wetFood: "WET FOOD",
    catLitter: "CAT LITTER",
    dryFoodSlides: [
      "Salmon\nCat Food",
      "Chicken\nKitten Food",
      "Chicken\nCat Food",
    ],
    wetFoodSlides: [
      "Salmon\nCat Food",
      "Chicken\nKitten Food",
      "Chicken\nCat Food",
    ],
    litterSlides: ["Natural\nCat Litter", "Lavender\nCat Litter", "Baby Powder\nCat Litter"],
    allPosts: "ALL POSTS",
  },
  products: {
    catTitle: "Cat Products",
    dogTitle: "Dog Products",
    filters: "Filters",
    types: { kuru: "Dry Food", yas: "Wet Food", kum: "Cat Litter" },
    prevImage: "Previous image",
    nextImage: "Next image",
    accordion: {
      aciklama: "Product Description",
      icindekiler: "Ingredients",
      analitikBilesenler: "Analytical Constituents",
      besleyiciIlaveler: "Nutritional Additives",
    },
    freeFrom: [
      "Potato\nFree",
      "Wheat\nFree",
      "Soy\nFree",
      "No\nChemical\nFlavourings",
      "No\nColourants",
      "No\nArtificial\nSweeteners",
    ],
    friendshipTitle1: "REAL FRIENDSHIP,",
    friendshipTitle2: "REAL CARE!",
    whyEyebrow: "Why Friends?",
    whyTitle: "Low-Grain, Healthy Food",
    whyText:
      "Together with our nutrition experts, we created a special hypoallergenic, reduced-grain formula so our beloved companions can eat in line with their natural way of life and live healthier. Rich in highly digestible animal protein sources, Friends is specially developed for pets with digestive and allergy sensitivities. It contains no beef, dairy products, wheat, soy, potatoes, artificial sweeteners, colourants, chemical flavourings or GMOs, which are associated with allergic reactions!",
    dogFoodAlt: "Dog Food",
    catFoodAlt: "Cat Food",
  },
  blog: {
    title: "Blog",
    description:
      "Friends guides on cat and dog nutrition, wet food and cat litter.",
    allPosts: "← All Posts",
  },
};

export const dictionaries: Record<Lang, Dictionary> = { tr, en };
