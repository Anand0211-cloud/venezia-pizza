const SITE_ASSETS_URL =
  'https://myubzgnheofvuwyehnox.supabase.co/storage/v1/object/public/menu-dishes/site-assets';

const heroPizzaImg = `${SITE_ASSETS_URL}/hero_pizza.webp`;
const veniceRialtoImg = `${SITE_ASSETS_URL}/venice_rialto.webp`;
const catPizzaImg = `${SITE_ASSETS_URL}/cat_pizza.webp`;
const catPastaImg = `${SITE_ASSETS_URL}/cat_pasta.webp`;
const catDonerImg = `${SITE_ASSETS_URL}/cat_doner.webp`;
const catSaladImg = `${SITE_ASSETS_URL}/cat_salad.webp`;
const catSchnitzelImg = `${SITE_ASSETS_URL}/cat_schnitzel.webp`;
const calzoneImg = `${SITE_ASSETS_URL}/cat_calzone.webp`;

const offerA1Img = `${SITE_ASSETS_URL}/Offer1.webp`;
const offerA2Img = `${SITE_ASSETS_URL}/Offer2.webp`;
const offerA3Img = `${SITE_ASSETS_URL}/offer3.webp`;

const varietyPizzaHeroImg = `${SITE_ASSETS_URL}/variety_pizza_hero.webp`;
const greenLettuceImg = `${SITE_ASSETS_URL}/green_lettuce.webp`;
const burgerAssembledImg = `${SITE_ASSETS_URL}/burger_assembled.webp`;

const DISHES_URL =
  'https://myubzgnheofvuwyehnox.supabase.co/storage/v1/object/public/menu-dishes/dishes';

const pizza1Img = `${DISHES_URL}/pizza-1_img1_1791916964409.webp`;
const pizza2Img = `${DISHES_URL}/pizza-2_img1_1791917000135.webp`;
const pizza3Img = `${DISHES_URL}/pizza-3_img1_1791917091027.webp`;
const pizza4Img = `${DISHES_URL}/pizza-7_img1_1792052869008.webp`;
const pizza5Img = `${DISHES_URL}/pizza-5_img1_1791917201398.webp`;

const pastaSpecialImg = `${SITE_ASSETS_URL}/pasta_special.webp`;
const burgerCrispyImg = `${SITE_ASSETS_URL}/burger_crispy.webp`;
const tiramisuImg = `${SITE_ASSETS_URL}/tiramisu_dessert.webp`;

export const SITE_LOGOS = {
  navbar: `${SITE_ASSETS_URL}/logo_Navbar.webp`,
  footer: `${SITE_ASSETS_URL}/logo_footer.webp`,
};

export const images = {
  heroPizza: heroPizzaImg,
  varietyPizzaHero: varietyPizzaHeroImg,
  greenLettuce: greenLettuceImg,
  burgerAssembled: burgerAssembledImg,
  veniceRialto: veniceRialtoImg,
  categories: {
    all: heroPizzaImg,
    pizza: catPizzaImg,
    calzone: calzoneImg,
    pasta: catPastaImg,
    doner: catDonerImg,
    salad: catSaladImg,
    international: catSchnitzelImg,
    schnitzel: catSchnitzelImg,
    burger: burgerCrispyImg,
    dessert: tiramisuImg,
  },
  offers: {
    a1: offerA1Img,
    a2: offerA2Img,
    a3: offerA3Img,
  },
  pizzas: {
    pizza1: pizza1Img,
    pizza2: pizza2Img,
    pizza3: pizza3Img,
    pizza4: pizza4Img,
    pizza5: pizza5Img,
    margherita: pizza1Img,
    salami: pizza2Img,
    prosciutto: pizza3Img,
    tonno: pizza4Img,
    special: pizza5Img,
  },
  dishes: {
    pastaSpecial: pastaSpecialImg,
    burgerCrispy: burgerCrispyImg,
    tiramisu: tiramisuImg,
    schnitzel: catSchnitzelImg,
    doner: catDonerImg,
    salad: catSaladImg,
  },
};
