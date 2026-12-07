import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, getDoc, writeBatch, serverTimestamp } from 'firebase/firestore';

const imageFolder = '/images/December';

const products = [
  {
    id: 'lattafa-musamam-black-intense',
    name: 'Musamam Black Intense',
    brand: 'Lattafa',
    category: 'unisex',
    type: 'EDP',
    price: 57000,
    size: '100ml',
    image: `${imageFolder}/Lattafa-musamam-display.jpg`,
    images: [
      `${imageFolder}/Lattafa-musamam-display.jpg`,
      `${imageFolder}/Lattafa-musamam-pack.jpg`,
      `${imageFolder}/Lattafa-musamam-pack2.jpg`,
    ],
    description: 'A bold, dark aromatic-woody fragrance that opens with crisp lavender, bergamot, nutmeg and sage, unfolds into a warm heart of geranium and cedarwood, and settles into an indulgent base of roasted tonka bean, cocoa, maple wood, patchouli and ambrofix.',
    details: {
      topNotes: ['Lavender', 'Bergamot', 'Nutmeg', 'Sage'],
      heartNotes: ['Geranium', 'Rosyfolia', 'Mahonial', 'Cedarwood'],
      baseNotes: ['Maple Wood', 'Cocoa', 'Roasted Tonka Bean', 'Patchouli', 'Ambrofix'],
    },
    isNew: true,
    inStock: true,
    featured: true,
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
    isNew: product.isNew ?? true,
    inStock: product.inStock ?? true,
    featured: product.featured ?? false,
    collection: null,
    rating: 0,
    reviewCount: 0,
    createdAt: serverTimestamp(),
  });
}

if (toCreate.length) await batch.commit();
console.log(`Created ${toCreate.length} product(s): ${toCreate.map((product) => product.id).join(', ') || 'none'}`);
console.log(`Skipped ${skipped.length} existing product(s): ${skipped.join(', ') || 'none'}`);
process.exit(0);
