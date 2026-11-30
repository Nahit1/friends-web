import type { Lang } from "../i18n/dictionary";
export type { Lang };

/** Liste maddesi: [kalın başlık, açıklama] */
type Item = [string, string];

export type Block =
  | { h2: string }
  | { p: string }
  | { ul: Item[] }
  | { ol: Item[] }
  | { note: string };

type PostContent = {
  title: string;
  /** Kartlarda özet ve sayfanın meta description'ı olarak kullanılır. */
  description: string;
  blocks: Block[];
};

export type BlogPost = {
  slug: string;
  image: string;
  /** Dekupe (arka planı olmayan) görseller için "contain". */
  imageFit?: "cover" | "contain";
  tr: PostContent;
  en: PostContent;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "kedi-kopek-mamasi-secimi",
    image: "/images/blog-2.jpg",
    tr: {
      title:
        "Kedi ve Köpek Maması Seçerken Nelere Dikkat Edilmeli? Doğru Beslenme Rehberi",
      description:
        "Kedi ve köpek maması seçerken dikkat edilmesi gerekenleri, doğru porsiyon miktarını ve sağlıklı beslenme önerilerini Friends rehberiyle keşfedin.",
      blocks: [
        {
          p: "Evcil hayvanlarımızın sağlıklı, mutlu ve enerjik bir yaşam sürmesinde doğru beslenme önemli bir yere sahiptir. Kediler ve köpekler, yaşlarına, kilolarına, hareket düzeylerine ve özel beslenme ihtiyaçlarına göre farklı besin gereksinimlerine sahiptir. Bu nedenle doğru kedi maması veya köpek maması seçimi, onların günlük yaşam kalitesini destekleyen en önemli adımlardan biridir.",
        },
        { h2: "Kaliteli Kuru Mama Seçiminin Önemi" },
        {
          p: "Kedi ve köpekler için kuru mama seçerken öncelikle ürünün besin değerlerine, içerik kalitesine ve hayvanın yaşam evresine uygunluğuna dikkat edilmelidir. Protein, yağ, vitamin ve mineraller gibi temel besin öğelerinin dengeli bir şekilde sunulması, günlük beslenme ihtiyaçlarının karşılanmasına yardımcı olur.",
        },
        {
          p: "Kedi maması seçerken kedilerin kendilerine özgü beslenme ihtiyaçları, köpek maması seçerken ise köpeğin ırkı, büyüklüğü ve aktivite seviyesi göz önünde bulundurulmalıdır. Yavru, yetişkin ve yaşlı hayvanlar için farklı beslenme gereksinimleri bulunduğundan, doğru mama çeşidinin tercih edilmesi önemlidir.",
        },
        { h2: "Kuru Mama Kullanım Önerileri" },
        {
          p: "Kedi ve köpeklerin kuru mama ile beslenmesinde düzenli bir beslenme rutini oluşturmak önemlidir.",
        },
        {
          ul: [
            [
              "Porsiyon kontrolü",
              "Günlük mama miktarı, ürün ambalajında belirtilen beslenme tablosu dikkate alınarak hayvanın kilosuna, yaşına ve aktivite seviyesine göre ayarlanmalıdır.",
            ],
            [
              "Düzenli öğünler",
              "Günlük mama miktarı, hayvanın ihtiyaçlarına uygun öğünlere bölünerek verilmelidir.",
            ],
            [
              "Temiz içme suyu",
              "Kuru mama tüketen kedi ve köpeklerin yanında her zaman taze ve temiz içme suyu bulundurulmalıdır.",
            ],
            [
              "Mama değişimi",
              "Yeni bir kuru mamaya geçerken sindirim sisteminin uyum sağlaması için eski mama ile yeni mama kademeli olarak karıştırılmalıdır.",
            ],
            [
              "Doğru saklama",
              "Kuru mamalar serin, kuru ve doğrudan güneş ışığı almayan bir ortamda, ambalajı kapalı şekilde muhafaza edilmelidir.",
            ],
          ],
        },
        { h2: "Kediler ve Köpekler İçin Doğru Beslenme Rutini" },
        {
          p: "Beslenme düzeni oluşturulurken yalnızca mamanın miktarı değil, düzenli tüketim alışkanlıkları da dikkate alınmalıdır. Mama kabının temiz tutulması, günlük tüketimin takip edilmesi ve hayvanın kilo değişiminin gözlemlenmesi sağlıklı bir beslenme rutini oluşturulmasına yardımcı olur.",
        },
        {
          p: "Beslenme ihtiyaçlarında belirgin değişiklikler görüldüğünde veteriner hekim görüşü alınmalıdır.",
        },
        { h2: "Friends ile Her Gün Özenli Beslenme" },
        {
          p: "Friends olarak, kedi ve köpeklerin günlük beslenme ihtiyaçlarını önemsiyor, farklı ihtiyaçlara yönelik kuru mama çeşitlerimizle patili dostlarımızın yaşamına eşlik ediyoruz. Çünkü onlar bizim için yalnızca evcil hayvan değil, hayatımızı güzelleştiren gerçek dostlarımız.",
        },
        {
          p: "Friends ile onların beslenmesine gösterdiğiniz özen, sevginizin en güzel ifadelerinden biridir.",
        },
      ],
    },
    en: {
      title: "How to Choose the Right Cat and Dog Food: A Complete Nutrition Guide",
      description:
        "Discover what to consider when choosing cat and dog food, how to get portions right and tips for healthy feeding with the Friends guide.",
      blocks: [
        {
          p: "Proper nutrition plays an important role in helping our beloved pets live healthy, happy, and active lives. Cats and dogs have different nutritional requirements depending on their age, weight, activity level, and individual needs. Choosing the right dry cat food or dog food is therefore an essential step in supporting their overall well-being.",
        },
        { h2: "The Importance of Choosing Quality Dry Food" },
        {
          p: "When selecting dry food for cats and dogs, it is important to consider nutritional values, ingredient quality, and suitability for their life stage. A balanced combination of essential nutrients, including protein, fat, vitamins, and minerals, helps support their daily nutritional needs.",
        },
        {
          p: "Cats have specific dietary requirements, while dogs may need different nutritional profiles depending on their breed, size, and activity level. Since puppies, kittens, adult pets, and senior animals have different nutritional needs, choosing an appropriate formula is essential.",
        },
        { h2: "Dry Food Feeding Recommendations" },
        {
          p: "Establishing a consistent feeding routine helps support healthy eating habits.",
        },
        {
          ul: [
            [
              "Portion control",
              "Adjust daily food portions according to your pet's weight, age, and activity level, following the feeding guide on the product packaging.",
            ],
            [
              "Regular meals",
              "Divide the recommended daily amount into suitable meals based on your pet's needs.",
            ],
            [
              "Fresh drinking water",
              "Always provide clean, fresh drinking water alongside dry food.",
            ],
            [
              "Food transition",
              "When introducing a new dry food, gradually mix it with the previous food to help your pet adjust.",
            ],
            [
              "Proper storage",
              "Keep dry food in a cool, dry place away from direct sunlight, with the packaging securely closed.",
            ],
          ],
        },
        { h2: "Building a Healthy Feeding Routine for Cats and Dogs" },
        {
          p: "A healthy feeding routine involves more than simply choosing the right amount of food. Keeping food bowls clean, monitoring daily food consumption, and observing weight changes can all contribute to better feeding habits.",
        },
        {
          p: "If you notice significant changes in your pet's nutritional needs, consult a veterinarian.",
        },
        { h2: "Thoughtful Nutrition Every Day with Friends" },
        {
          p: "At Friends, we care about the daily nutritional needs of cats and dogs. With our range of dry food options designed for different needs, we aim to be part of your furry companions' everyday lives.",
        },
        {
          p: "Because they are more than pets; they are true friends who make our lives better. With Friends, caring about their nutrition is another beautiful way to show your love.",
        },
      ],
    },
  },
  {
    slug: "bentonit-kedi-kumu",
    image:
      "/images/Firefly_Gemini Flash_görseldeki kabın yeşil görünen kısmını metalik mavi yap 297996.png",
    imageFit: "contain",
    tr: {
      title:
        "Bentonit Kedi Kumu Nedir? Doğru Kedi Kumu Seçimi ve Kullanım Rehberi",
      description:
        "Bentonit kedi kumu nedir, nasıl kullanılır? Güçlü topaklanma, koku kontrolü, günlük temizlik ve doğru kedi kumu seçimi hakkında bilgi edinin.",
      blocks: [
        {
          p: "Kedilerin temiz, konforlu ve hijyenik bir yaşam alanına sahip olması hem onların mutluluğu hem de ev ortamının temizliği açısından önemlidir. Bu noktada doğru kedi kumu seçimi, günlük bakımın en önemli parçalarından biridir. Doğal yapısı, sıvı emme kapasitesi ve topaklanma özellikleriyle bentonit kedi kumu, kedi sahipleri tarafından sıklıkla tercih edilen seçeneklerden biridir.",
        },
        { h2: "Bentonit Kedi Kumu Nedir?" },
        {
          p: "Bentonit, doğal olarak oluşan ve yüksek sıvı emme kapasitesine sahip bir kil mineralidir. Kedi kumu üretiminde kullanılan bentonit, sıvıyla temas ettiğinde topaklanarak atıkların kolayca temizlenmesini sağlar.",
        },
        {
          p: "Topaklanan bentonit kedi kumları, günlük kum temizliğini kolaylaştırırken kum kabının daha uzun süre temiz kalmasına yardımcı olur. Güçlü topaklanma, yüksek sıvı emme kapasitesi ve etkili koku kontrolü, kaliteli bir bentonit kedi kumunda dikkat edilmesi gereken temel özelliklerdir.",
        },
        { h2: "İyi Bir Bentonit Kedi Kumu Nasıl Olmalı?" },
        {
          p: "Kedi kumu seçerken kedinizin konforunu ve evinizin hijyenini birlikte değerlendirmek gerekir.",
        },
        {
          ul: [
            [
              "Güçlü topaklanma",
              "Sıvıyla temas eden kumun kolayca topaklanması, atıkların pratik şekilde temizlenmesini sağlar.",
            ],
            [
              "Yüksek sıvı emme kapasitesi",
              "Sıvının etkili şekilde emilmesi, kumun kullanım performansını destekler.",
            ],
            [
              "Etkili koku kontrolü",
              "İstenmeyen kokuların kontrol altında tutulmasına yardımcı olur.",
            ],
            [
              "Düşük toz oranı",
              "Daha az toz oluşturan ürünler, kum değişimi ve günlük temizlik sırasında kullanım konforunu artırır.",
            ],
            [
              "Doğal içerik",
              "Bentonitin doğal mineral yapısı, kedi kumu seçiminde tercih edilen özelliklerden biridir.",
            ],
          ],
        },
        { h2: "Bentonit Kedi Kumu Nasıl Kullanılır?" },
        {
          p: "Bentonit kedi kumundan yüksek verim almak için doğru kullanım ve düzenli temizlik oldukça önemlidir.",
        },
        {
          ol: [
            [
              "Kum kabını hazırlayın",
              "Temiz ve tamamen kuru bir kedi kum kabı kullanın.",
            ],
            [
              "Uygun miktarda kum ekleyin",
              "Kum kabına en az 7 cm yüksekliğinde bentonit kedi kumu doldurun. Kedinizin alışkanlıklarına ve kumun kullanım talimatlarına göre miktarı ayarlayabilirsiniz.",
            ],
            [
              "Günlük temizlik yapın",
              "Oluşan topakları ve katı atıkları her gün düzenli olarak temizleyin.",
            ],
            [
              "Eksilen kumu tamamlayın",
              "Temizlik sırasında azalan kum miktarını tamamlayarak uygun doluluk seviyesini koruyun.",
            ],
            [
              "Kum kabını düzenli yenileyin",
              "Kullanım yoğunluğuna ve ürünün özelliklerine bağlı olarak kumu tamamen yenileyin ve kabı temizleyin.",
            ],
          ],
        },
        {
          note: "Kullanılmış bentonit kedi kumunu tuvalete dökmeyin. Uygun şekilde evsel atık olarak uzaklaştırın.",
        },
        { h2: "Kedi Kumu Kullanımında Hijyenin Önemi" },
        {
          p: "Kedi kum kabının sessiz, kolay ulaşılabilir ve kedinizin kendini rahat hissedeceği bir yerde bulunması önemlidir. Kum kabının düzenli temizlenmesi, kedinizin tuvalet alışkanlıklarını destekler. Ayrıca kum kabının boyutunun kedinizin rahatça hareket edebileceği ölçülerde olması gerekir.",
        },
        { h2: "Friends Bentonit Kedi Kumu ile Temiz ve Konforlu Bir Yaşam Alanı" },
        {
          p: "Friends Bentonit Kedi Kumu; güçlü topaklanma, yüksek sıvı emme kapasitesi ve etkili koku kontrolü gibi özellikleriyle günlük kedi kumu bakımını kolaylaştırmayı hedefler. Doğal bentonit yapısı ve kullanım kolaylığıyla kedilerinizin yaşam alanında temizlik ve konforu bir araya getirir.",
        },
        {
          p: "Çünkü kedilerimizin mutluluğu, kendilerini güvende ve rahat hissettikleri temiz bir yaşam alanıyla başlar.",
        },
      ],
    },
    en: {
      title: "What Is Bentonite Cat Litter? A Guide to Choosing and Using Cat Litter",
      description:
        "What is bentonite cat litter and how do you use it? Learn about strong clumping, odor control, daily cleaning and choosing the right cat litter.",
      blocks: [
        {
          p: "Providing cats with a clean, comfortable, and hygienic living environment is essential for both their well-being and the cleanliness of your home. Choosing the right cat litter is an important part of everyday cat care. Thanks to its natural structure, liquid absorption capacity, and clumping properties, bentonite cat litter is a popular choice among cat owners.",
        },
        { h2: "What Is Bentonite Cat Litter?" },
        {
          p: "Bentonite is a naturally occurring clay mineral known for its high liquid absorption capacity. When used in cat litter, bentonite absorbs liquid and forms clumps, making waste removal easier.",
        },
        {
          p: "Clumping bentonite cat litter simplifies daily cleaning and helps keep the litter tray cleaner for longer. Strong clumping performance, high liquid absorption, and effective odor control are among the key features to look for when choosing quality bentonite cat litter.",
        },
        { h2: "What Makes Good Bentonite Cat Litter?" },
        {
          p: "When choosing cat litter, it is important to consider both your cat's comfort and your home's hygiene.",
        },
        {
          ul: [
            [
              "Strong clumping",
              "Forms firm clumps upon contact with liquid, making waste removal easier.",
            ],
            [
              "High liquid absorption",
              "Helps absorb moisture effectively and supports overall litter performance.",
            ],
            [
              "Effective odor control",
              "Helps keep unwanted odors under control.",
            ],
            [
              "Low dust",
              "Lower-dust formulas improve comfort during everyday cleaning and litter changes.",
            ],
            [
              "Natural composition",
              "Bentonite's naturally occurring mineral structure is a preferred feature in cat litter.",
            ],
          ],
        },
        { h2: "How to Use Bentonite Cat Litter" },
        {
          p: "Proper use and regular cleaning are essential to getting the best performance from bentonite cat litter.",
        },
        {
          ol: [
            [
              "Prepare the litter tray",
              "Use a clean and completely dry litter tray.",
            ],
            [
              "Add the right amount of litter",
              "Fill the tray with at least 7 cm of bentonite cat litter. Adjust the amount according to your cat's habits and the product instructions.",
            ],
            [
              "Clean daily",
              "Remove clumps and solid waste regularly every day.",
            ],
            [
              "Top up the litter",
              "Replace the amount removed during cleaning to maintain the appropriate litter depth.",
            ],
            [
              "Replace the litter regularly",
              "Completely change the litter and clean the tray according to usage frequency and product instructions.",
            ],
          ],
        },
        {
          note: "Do not flush used bentonite cat litter down the toilet. Dispose of it appropriately with household waste.",
        },
        { h2: "Why Is Litter Tray Hygiene Important?" },
        {
          p: "Place the litter tray in a quiet, accessible area where your cat feels comfortable. Regular cleaning helps maintain good litter box habits. It is also important to choose a tray large enough for your cat to move around comfortably.",
        },
        { h2: "A Clean and Comfortable Space with Friends Bentonite Cat Litter" },
        {
          p: "Friends Bentonite Cat Litter is designed to make everyday litter care easier with features such as strong clumping, high liquid absorption, and effective odor control. Combining natural bentonite with practical everyday performance, it helps create a cleaner and more comfortable environment for your cats.",
        },
        {
          p: "Because your cat's happiness begins with a clean and comfortable space where they feel safe.",
        },
      ],
    },
  },
  {
    slug: "konserve-yas-mama",
    image: "/images/Layer 4.png",
    tr: {
      title: "Konserve Kedi Maması Nedir? Yaş Mama Seçimi ve Kullanım Rehberi",
      description:
        "Konserve kedi maması nasıl seçilir ve verilir? Yaş mama kullanımı, saklama koşulları ve kuru mamayla birlikte beslenme hakkında bilgi edinin.",
      blocks: [
        {
          p: "Kedilerimizin beslenme rutinine lezzet ve çeşitlilik katmanın yollarından biri de konserve yaş mamalardır. Farklı et ve balık içerikleriyle sunulan yaş mamalar, kedilerin damak zevkine hitap ederken günlük beslenme düzenine de farklılık kazandırır.",
        },
        {
          p: "Peki, konserve kedi maması seçerken nelere dikkat edilmeli? Yaş mama ne sıklıkla verilmeli ve nasıl saklanmalı? Kediniz için doğru yaş mama kullanımına dair bilmeniz gerekenleri bir araya getirdik.",
        },
        { h2: "Konserve Kedi Maması Neden Tercih Edilir?" },
        {
          p: "Yaş kedi mamaları, lezzetli dokuları ve farklı içerik seçenekleri sayesinde kedilerin beslenme rutinini çeşitlendirmek için tercih edilir. Etli, balıklı, soslu veya farklı dokularda hazırlanan konserve mamalar, kedilerin farklı damak zevklerine hitap eder.",
        },
        {
          p: "Yaş mama seçerken ürünün içerik bilgilerini, besin değerlerini ve tam mama ya da tamamlayıcı mama olarak sınıflandırılmasını kontrol etmek önemlidir. Tam mamalar günlük beslenme için gerekli besin öğelerini karşılamak üzere formüle edilirken, tamamlayıcı mamalar ana beslenme düzenini desteklemek amacıyla kullanılır.",
        },
        { h2: "Doğru Yaş Mama Nasıl Seçilir?" },
        {
          p: "Kediniz için yaş mama seçerken aşağıdaki noktalara dikkat edebilirsiniz:",
        },
        {
          ul: [
            [
              "İçerik kalitesi",
              "Ürünün et, balık ve diğer içerik bilgilerini inceleyin.",
            ],
            [
              "Besin değerleri",
              "Protein, yağ ve diğer besin değerlerinin kedinizin ihtiyaçlarına uygunluğunu değerlendirin.",
            ],
            [
              "Yaşam evresi",
              "Yavru, yetişkin veya yaşlı kedilerin ihtiyaçlarına uygun ürünleri tercih edin.",
            ],
            [
              "Mama türü",
              "Ürünün tam mama mı yoksa tamamlayıcı mama mı olduğunu kontrol edin.",
            ],
            [
              "Lezzet çeşitliliği",
              "Kedinizin damak zevkine uygun farklı et ve balık çeşitlerini değerlendirin.",
            ],
          ],
        },
        { h2: "Konserve Yaş Mama Nasıl Verilir?" },
        {
          p: "Yaş mamaların doğru miktarda ve uygun koşullarda sunulması, beslenme düzeni açısından önemlidir.",
        },
        {
          ol: [
            [
              "Porsiyonu belirleyin",
              "Günlük mama miktarını ürün ambalajındaki beslenme önerilerine ve kedinizin ihtiyaçlarına göre ayarlayın.",
            ],
            [
              "Ürün türünü kontrol edin",
              "Tam mamaları günlük beslenme planına dahil edebilirsiniz. Tamamlayıcı mamaları ise ana beslenme düzenini destekleyecek şekilde, ambalajındaki önerilere uygun olarak verin.",
            ],
            [
              "Oda sıcaklığına getirin",
              "Buzdolabında saklanan yaş mamayı servis öncesinde uygun sıcaklığa gelmesi için kısa süre bekletin.",
            ],
            ["Temiz kap kullanın", "Yaş mamayı temiz bir mama kabında servis edin."],
            [
              "Tüketilmeyen mamayı kaldırın",
              "Mama kabında uzun süre bekleyen yaş mamayı yeniden servis etmeyin. Ürünün ambalajındaki saklama ve tüketim talimatlarına uyun.",
            ],
            [
              "Açıldıktan sonra doğru saklayın",
              "Açılmış konserve mamayı kapalı bir kapta buzdolabında muhafaza edin ve ambalajda belirtilen süre içinde tüketin.",
            ],
          ],
        },
        { h2: "Kuru Mama ve Yaş Mama Birlikte Verilebilir mi?" },
        {
          p: "Kuru mama ve yaş mama, doğru porsiyonlama yapıldığında aynı beslenme planında birlikte kullanılabilir. Burada önemli olan, kedinizin günlük toplam enerji ve besin ihtiyacının dikkate alınmasıdır.",
        },
        {
          p: "Yaş mama miktarı artırıldığında kuru mama miktarının da buna göre düzenlenmesi gerekir. Böylece gereğinden fazla beslenmenin önüne geçilebilir. Kedinizin özel beslenme ihtiyaçları için veteriner hekiminize danışabilirsiniz.",
        },
        { h2: "Friends Konserve Yaş Mamalar ile Lezzetli Öğünler" },
        {
          p: "Friends konserve yaş mama çeşitleri, özenle hazırlanan içerikleri ve farklı et ve balık seçenekleriyle kedilerinizin beslenme rutinine lezzet katmak için sunulur. Farklı damak zevklerine hitap eden seçenekleriyle her öğünü daha keyifli hale getirmeyi hedefler.",
        },
        {
          p: "Çünkü dostlarımızın mutluluğu, onların ihtiyaçlarını anlamak ve günlük yaşamlarının her ayrıntısına özen göstermekle başlar.",
        },
      ],
    },
    en: {
      title: "What Is Canned Cat Food? A Guide to Choosing and Serving Wet Food",
      description:
        "How do you choose and serve canned cat food? Learn about using wet food, storage conditions and feeding it together with dry food.",
      blocks: [
        {
          p: "One of the ways to add flavor and variety to your cat's feeding routine is through canned wet food. Available in different meat and fish varieties, wet food appeals to cats' taste preferences while bringing variety to their daily meals.",
        },
        {
          p: "What should you consider when choosing canned cat food? How often should you serve wet food, and how should it be stored? Here is a practical guide to choosing and serving wet food for your cat.",
        },
        { h2: "Why Choose Canned Cat Food?" },
        {
          p: "Wet cat food is a popular choice for adding variety to a cat's feeding routine, thanks to its appealing textures and different ingredient options. Available in meat, fish, gravy, and other textures, canned food offers choices for different feline taste preferences.",
        },
        {
          p: "When selecting wet food, it is important to check the ingredients, nutritional values, and whether the product is classified as a complete or complementary food. Complete foods are formulated to provide the nutrients needed for daily feeding, while complementary foods are intended to supplement the main diet.",
        },
        { h2: "How to Choose the Right Wet Cat Food" },
        {
          p: "Consider the following factors when choosing wet food for your cat:",
        },
        {
          ul: [
            [
              "Ingredient quality",
              "Check the product's meat, fish, and other ingredient information.",
            ],
            [
              "Nutritional values",
              "Consider whether the protein, fat, and other nutritional values are suitable for your cat's needs.",
            ],
            [
              "Life stage",
              "Choose products appropriate for kittens, adult cats, or senior cats.",
            ],
            [
              "Food classification",
              "Check whether the product is a complete or complementary food.",
            ],
            [
              "Flavor variety",
              "Explore different meat and fish options to suit your cat's preferences.",
            ],
          ],
        },
        { h2: "How to Serve Canned Wet Food" },
        {
          p: "Serving wet food in appropriate portions and under the right conditions is important for a healthy feeding routine.",
        },
        {
          ol: [
            [
              "Determine the portion",
              "Adjust the daily amount according to the feeding recommendations on the packaging and your cat's individual needs.",
            ],
            [
              "Check the food classification",
              "Complete foods can be included in your cat's daily feeding plan. Complementary foods should be served according to the package instructions as a supplement to the main diet.",
            ],
            [
              "Bring it to a suitable temperature",
              "If refrigerated, allow the wet food to reach a suitable serving temperature before offering it to your cat.",
            ],
            ["Use a clean bowl", "Always serve wet food in a clean food bowl."],
            // Bu noktadan sonrası gönderilen İngilizce metinde yoktu;
            // Türkçe metinden çevrildi, yayından önce kontrol edilmeli.
            [
              "Remove uneaten food",
              "Do not re-serve wet food that has been left in the bowl for a long time. Follow the storage and consumption instructions on the packaging.",
            ],
            [
              "Store properly after opening",
              "Keep opened canned food in a closed container in the refrigerator and use it within the time stated on the packaging.",
            ],
          ],
        },
        { h2: "Can Dry and Wet Food Be Fed Together?" },
        {
          p: "With the right portioning, dry and wet food can be used together in the same feeding plan. What matters is taking your cat's total daily energy and nutritional needs into account.",
        },
        {
          p: "When you increase the amount of wet food, the amount of dry food should be adjusted accordingly to avoid overfeeding. You can consult your veterinarian about your cat's specific nutritional needs.",
        },
        { h2: "Delicious Meals with Friends Canned Wet Food" },
        {
          p: "Friends canned wet food varieties are carefully prepared with different meat and fish options to add flavor to your cats' feeding routine. With choices that appeal to different tastes, they aim to make every meal more enjoyable.",
        },
        {
          p: "Because our companions' happiness begins with understanding their needs and caring for every detail of their daily lives.",
        },
      ],
    },
  },
];
