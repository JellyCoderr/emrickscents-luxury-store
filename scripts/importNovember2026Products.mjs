import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, getDoc, writeBatch, serverTimestamp } from 'firebase/firestore';

const imageFolder = '/images/November-2026';

const products = [
  {
    id: 'ahmed-al-maghribi-oud-and-roses', name: 'Oud & Roses', brand: 'Ahmed Al Maghribi', category: 'unisex', type: 'EDP', price: 85000, size: '60ml',
    image: `${imageFolder}/Ahmed-Almagribhi-oud&roses-display.jpg`, images: [`${imageFolder}/Ahmed-Almagribhi-oud&roses-display.jpg`, `${imageFolder}/Ahmed-Almagribhi-oud&roses-pack.jpg`, `${imageFolder}/Ahmed-Almagribhi-oud&roses-2.jpg`],
    description: 'A refined floral-oud composition where Turkish rose, peony and lavender meet creamy sandalwood, frankincense and a deep woody oud dry-down.',
    details: { topNotes: ['Turkish Rose', 'Lavender', 'Citrus', 'Peony'], heartNotes: ['Sandalwood', 'Frankincense', 'White Flowers'], baseNotes: ['Oud', 'Guaiac Wood', 'Oakmoss', 'Musk', 'Ambroxan'] },
  },
  {
    id: 'ahmed-al-maghribi-ignite-oud', name: 'Ignite Oud', brand: 'Ahmed Al Maghribi', category: 'unisex', type: 'EDP', price: 90000, size: '60ml',
    image: `${imageFolder}/Ahmed-Almagribhi-ignite-oud-display.jpg`, images: [`${imageFolder}/Ahmed-Almagribhi-ignite-oud-display.jpg`, `${imageFolder}/Ahmed-Almagribhi-ignite-oud-pack.jpg`, `${imageFolder}/Ahmed-Almagribhi-ignite-oud-2.jpg`],
    description: 'A bold, modern oud fragrance with aromatic freshness, warm spice and a smooth base of moss, musk, amber and sandalwood.',
    details: { topNotes: ['Aromatic Notes', 'Fresh Spices'], heartNotes: ['Rose', 'Jasmine', 'Saffron', 'Woody Notes'], baseNotes: ['Moss', 'Musk', 'Amber', 'Sandalwood'] },
  },
  {
    id: 'ahmed-al-maghribi-ignite-rose', name: 'Ignite Rose', brand: 'Ahmed Al Maghribi', category: 'women', type: 'EDP', price: 90000, size: '60ml',
    image: `${imageFolder}/Ahmed-Almagribhi-ignite-rose.jpg`, images: [`${imageFolder}/Ahmed-Almagribhi-ignite-rose.jpg`],
    description: 'A luminous floral-oud fragrance that opens with bergamot, saffron and aldehydes before blooming into Bulgarian rose, orange blossom and vetiver.',
    details: { topNotes: ['Bergamot', 'Saffron', 'Aldehydes'], heartNotes: ['Oud', 'Bulgarian Rose', 'Orange Blossom', 'Vetiver', 'Water Lily', 'Frangipani'], baseNotes: ['Leather', 'Patchouli', 'Musk'] },
  },
  {
    id: 'lattafa-his-confession', name: 'His Confession', brand: 'Lattafa', category: 'men', type: 'EDP', price: 70000, size: '100ml',
    image: `${imageFolder}/Lattafa-his-confession-display.jpg`, images: [`${imageFolder}/Lattafa-his-confession-display.jpg`, `${imageFolder}/Lattafa-his-confession-pack.jpg`, `${imageFolder}/Lattafa-his-confession-2.jpg`],
    description: 'A warm, modern masculine scent where mandarin, cinnamon and lavender meet a smooth iris heart and a rich base of vanilla, tonka, amber and woods.',
    details: { topNotes: ['Mandarin', 'Cinnamon', 'Lavender'], heartNotes: ['Iris', 'Benzoin', 'Cypress', 'Mahanial'], baseNotes: ['Vanilla', 'Tonka Bean', 'Amber', 'Cedarwood', 'Incense', 'Patchouli'] },
  },
  {
    id: 'bujairami-hectic', name: 'Hectic', brand: 'Bujairami', category: 'unisex', type: 'Extrait de Parfum', price: 120000, size: '100ml',
    image: `${imageFolder}/Bujairami-hectic-display.jpg`, images: [`${imageFolder}/Bujairami-hectic-display.jpg`, `${imageFolder}/Bujairami-hectic-pack.jpg`],
    description: 'A fresh, modern unisex extrait built around sparkling citrus, spicy ginger, black tea and a clean woody-amber trail.',
    details: { topNotes: ['Citron', 'Calabrian Bergamot', 'Sicilian Orange', 'Ginger'], heartNotes: ['Black Tea', 'Neroli', 'Cinnamon'], baseNotes: ['Ambroxan', 'Woody Notes', 'Musk'] },
  },
  {
    id: 'armaf-luna', name: 'Luna', brand: 'Armaf', category: 'women', type: 'EDP', price: 54000, size: '100ml',
    image: `${imageFolder}/Armaf-luna-display.jpg`, images: [`${imageFolder}/Armaf-luna-display.jpg`, `${imageFolder}/Armaf-luna-pack.jpg`, `${imageFolder}/Armaf-luna-2.jpg`],
    description: 'A playful fruity-floral fragrance with bright citrus and apple, a sweet floral heart, and a creamy vanilla-musk base.',
    details: { topNotes: ['Bergamot', 'Italian Lemon', 'Apple'], heartNotes: ['Orange Blossom', 'Rose', 'Peony', 'Freesia', 'Strawberry', 'Coconut'], baseNotes: ['Musk', 'Vanilla', 'Raspberry', 'Amber', 'Honey', 'Patchouli'] },
  },
  {
    id: 'armaf-match-point', name: 'Match Point', brand: 'Armaf', category: 'men', type: 'EDP', price: 57000, size: '100ml',
    image: `${imageFolder}/Armaf-matchpoint-display.jpg`, images: [`${imageFolder}/Armaf-matchpoint-display.jpg`, `${imageFolder}/Armaf-matchpoint-pack.jpg`],
    description: 'A clean, polished aromatic fougère with bright citrus, a cool marine accord, lavender and a smooth woody-musky finish.',
    details: { topNotes: ['Citrus', 'Bergamot', 'Grapefruit', 'Marine Accord'], heartNotes: ['Aromatic Florals', 'Fresh Spices', 'Lavender'], baseNotes: ['Amber', 'Cedarwood', 'Musk'] },
  },
  {
    id: 'armaf-cool-ace', name: 'Cool Ace', brand: 'Armaf', category: 'men', type: 'EDP', price: 57000, size: '100ml',
    image: `${imageFolder}/Armaf-cool-ace-display.jpg`, images: [`${imageFolder}/Armaf-cool-ace-display.jpg`, `${imageFolder}/Armaf-cool-ace-pack.jpg`],
    description: 'A confident aromatic-spicy fragrance with bergamot, heliotrope and cumin over fresh spices, woods, musk and soft powdery accords.',
    details: { topNotes: ['Bergamot', 'Heliotrope', 'Cumin'], heartNotes: ['Aromatic Spices', 'Fresh Spices'], baseNotes: ['Woody Notes', 'Musk', 'Soft Powdery Accords'] },
  },
  {
    id: 'armaf-cloud-9', name: 'Cloud 9', brand: 'Armaf', category: 'unisex', type: 'EDP', price: 54000, size: '100ml',
    image: `${imageFolder}/Armaf-cloud9-display.jpg`, images: [`${imageFolder}/Armaf-cloud9-display.jpg`, `${imageFolder}/Armaf-cloud9-pack.jpg`],
    description: 'A fresh aromatic-aquatic fragrance that combines citrus and marine notes with fig, coconut, sandalwood, amber and vetiver.',
    details: { topNotes: ['Lemon', 'Marine Notes', 'Blue Ginger'], heartNotes: ['Sandalwood', 'Apple', 'Fig', 'Coconut', 'Patchouli'], baseNotes: ['Incense', 'Dry Amber', 'Vetiver', 'Tonka Bean'] },
  },
  {
    id: 'rayhaan-jungle-vibe', name: 'Jungle Vibe', brand: 'Rayhaan', category: 'unisex', type: 'EDP', price: 54000, size: '100ml',
    image: `${imageFolder}/Rayhaan jungle vibes-display.jpg`, images: [`${imageFolder}/Rayhaan jungle vibes-display.jpg`, `${imageFolder}/Rayhaan-jungle-vibes-pack.jpg`],
    description: 'A fresh green unisex fragrance that pairs bergamot and grapefruit with creamy fig and a smooth sandalwood base.',
    details: { topNotes: ['Bergamot', 'Grapefruit'], heartNotes: ['Fig'], baseNotes: ['Sandalwood'] },
  },
  {
    id: 'armaf-club-de-nuit-woman-extrait', name: 'Club de Nuit Woman Extrait de Parfum', brand: 'Armaf', category: 'women', type: 'Extrait de Parfum', price: 78000, size: '70ml',
    image: `${imageFolder}/Club-de-nuit-woman-extrait-de-parfum-display.jpg`, images: [`${imageFolder}/Club-de-nuit-woman-extrait-de-parfum-display.jpg`, `${imageFolder}/Club-de-nuit-woman-extrait-de-parfum-pack.jpg`, `${imageFolder}/Club-de-nuit-woman-extrait-de-parfum-2.jpg`, `${imageFolder}/Club-de-nuit-woman-extrait-de-parfum-3.jpg`],
    description: 'An elegant floral-fruity extrait with bright citrus and peach, a rose-and-jasmine heart, and a warm, sensual base.',
    details: { topNotes: ['Bergamot', 'Grapefruit', 'Peach', 'Orange'], heartNotes: ['Rose', 'Jasmine', 'Geranium', 'Litchi'], baseNotes: ['Vanilla', 'Musk', 'Patchouli', 'Vetiver'] },
  },
  {
    id: 'ysl-myslf-l-absolu', name: "MYSLF L'Absolu", brand: 'Yves Saint Laurent', category: 'men', type: 'EDP', price: 352500, size: '60ml',
    image: `${imageFolder}/Ysl-myslf-absolute-display.jpg`, images: [`${imageFolder}/Ysl-myslf-absolute-display.jpg`, `${imageFolder}/Ysl-myslf-absolute-pack.jpg`],
    description: 'A more intense MYSLF interpretation that layers fresh spice and orange blossom over warm woods for a refined, confident signature.',
    details: { topNotes: ['Ginger', 'Cardamom', 'Bergamot'], heartNotes: ['Orange Blossom'], baseNotes: ['Patchouli', 'Woody Notes', 'Amber'] },
  },
  {
    id: 'rasasi-hawas-lava-gold', name: 'Hawas Lava Gold', brand: 'Rasasi', category: 'men', type: 'EDP', price: 80000, size: '100ml',
    image: `${imageFolder}/Rasasi-Hawas-lava-gold-display.jpg`, images: [`${imageFolder}/Rasasi-Hawas-lava-gold-display.jpg`, `${imageFolder}/Rasasi-Hawas-lava-gold-pack.jpg`],
    description: 'A bold oriental-woody fragrance with juicy fruit, smoky leather and oud, settling into moss, patchouli, amber and caramel.',
    details: { topNotes: ['Lemon', 'Apple', 'Grapefruit', 'Pineapple'], heartNotes: ['Raspberry', 'Leather', 'Oud', 'Saffron'], baseNotes: ['White Moss', 'Patchouli', 'Amber', 'Caramel'] },
  },
  {
    id: 'ahmed-al-maghribi-summer-oud', name: 'Summer Oud', brand: 'Ahmed Al Maghribi', category: 'unisex', type: 'EDP', price: 78000, size: '60ml',
    image: `${imageFolder}/Ahmed-Almagribhi-summer-oud-display.jpg`, images: [`${imageFolder}/Ahmed-Almagribhi-summer-oud-display.jpg`, `${imageFolder}/Ahmed-Almagribhi-summer-oud-pack.jpg`],
    description: 'A more airy take on oud, balancing bright freshness and soft florals with a warm, earthy base of oud, musk, oakmoss, vetiver and leather.',
    details: { topNotes: ['Citrus', 'Fresh Aromatics'], heartNotes: ['Rose', 'Floral Notes', 'Woody Notes'], baseNotes: ['Oud Accord', 'Musk', 'Oakmoss', 'Vetiver', 'Leather'] },
  },
];

function loadFirebaseConfig() {
  const env = readFileSync(path.resolve('.env'), 'utf8');
  const values = Object.fromEntries(env.split(/\r?\n/).flatMap((line) => {
    const match = line.match(/^(VITE_FIREBASE_[A-Z_]+)=(.*)$/);
    return match ? [[match[1], match[2].trim().replace(/^['"]|['"]$/g, '')]] : [];
  }));

  const config = {
    apiKey: values.VITE_FIREBASE_API_KEY,
    authDomain: values.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: values.VITE_FIREBASE_PROJECT_ID,
    storageBucket: values.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: values.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: values.VITE_FIREBASE_APP_ID,
  };

  if (Object.values(config).some((value) => !value)) throw new Error('Firebase configuration is incomplete in .env.');
  return config;
}

for (const product of products) {
  for (const image of product.images) {
    if (!existsSync(path.resolve('public', image.slice(1)))) throw new Error(`Missing image: ${image}`);
  }
}

const app = initializeApp(loadFirebaseConfig());
const db = getFirestore(app);
const existing = await Promise.all(products.map(async (product) => ({
  product,
  exists: (await getDoc(doc(db, 'products', product.id))).exists(),
})));

const toCreate = existing.filter(({ exists }) => !exists).map(({ product }) => product);
const skipped = existing.filter(({ exists }) => exists).map(({ product }) => product.id);
const batch = writeBatch(db);

for (const product of toCreate) {
  batch.set(doc(db, 'products', product.id), {
    ...product,
    originalPrice: null,
    discount: null,
    ingredients: '',
    isNew: true,
    inStock: true,
    featured: false,
    collection: null,
    rating: 0,
    reviewCount: 0,
    createdAt: serverTimestamp(),
  });
}

if (toCreate.length) await batch.commit();
console.log(`Created ${toCreate.length} product(s): ${toCreate.map((product) => product.id).join(', ') || 'none'}`);
console.log(`Skipped ${skipped.length} existing product(s): ${skipped.join(', ') || 'none'}`);
