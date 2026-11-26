import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  SlidersHorizontal,
  Grid,
  List,
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Eye,
  Lock,
  LayoutDashboard,
  Package,
  Layers,
  ShoppingCart,
  Users,
  Percent,
  FileText,
  Image as ImageIcon,
  Video,
  LogOut,
  MapPin,
  Star,
  Camera,
  Phone,
  Mail,
  MessageCircle,
  CheckCircle2,
  ArrowUp,
  ArrowDown
} from 'lucide-react';

// ============================================================================
// BRAND CONFIGURATION, CURATED PHOTOGRAPHY & COMPLETE CATALOGUE DATA
// ============================================================================

const BRAND = {
  name: 'ZAYVARAT',
  established: '1984',
  flagship: '48-A MM Alam Road, Gulberg III, Lahore',
  phone: '+92 42 3575 8890',
  whatsapp: '+92 300 849 1984',
  email: 'concierge@zayvarat.pk',
  freeShippingThreshold: 150000
};

const formatPKR = (amount) =>
  `PKR ${Number(amount || 0).toLocaleString('en-PK')}`;

const PHOTOS = {
  catGold: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
  catDiamond: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85',
  catRings: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1000&q=85',
  catEarrings: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85',
  catNecklaces: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=85',
  catPendants: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=85',
  catBangles: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85',
  catBracelets: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=85',
  catNosepins: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1000&q=85',
  catWatches: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1000&q=85',
  bridal1: 'https://images.unsplash.com/photo-1601121141797-c7d2447a60b2?auto=format&fit=crop&w=1400&q=85',
  bridal2: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=1600&q=85',
  bridal3: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=85',
  craftsmanship: 'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&w=1200&q=85',
  ringAlt1: 'https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=1000&q=85',
  ringAlt2: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1000&q=85',
  earringAlt1: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85',
  necklaceAlt1: 'https://images.unsplash.com/photo-1608042314453-ae338d80c427?auto=format&fit=crop&w=1000&q=85',
  bangleAlt1: 'https://images.unsplash.com/photo-1535556116002-6281ff3e9f36?auto=format&fit=crop&w=1000&q=85',
  watchAlt1: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1000&q=85',
  pendant2: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85'
};

const DEFAULT_HERO_VIDEO = {
  desktopUrl: '/gemini_generated_video_c9c5422a.mp4',
  posterUrl: PHOTOS.bridal1,
  headline: 'An Heirloom of Elegance',
  subtitle: 'Jewellery crafted to honour beauty, heritage and the moments that matter.',
  announcement: 'Complimentary Insured Shipping Across Pakistan on Orders Above PKR 150,000 · Bridal Couture 2026'
};

const BRIDAL_CAMPAIGN_SCENES = [
  {
    id: 'scene-1',
    label: '22K Bridal Choker & Jhumkas on Burgundy Velvet',
    image: PHOTOS.bridal1,
    motion: 'scale(1.07) translate3d(-1%, -0.6%, 0)'
  },
  {
    id: 'scene-2',
    label: 'Pakistani Bridal Couture in Deep Maroon & Gold',
    image: PHOTOS.bridal2,
    motion: 'scale(1.08) translate3d(1%, -0.5%, 0)'
  },
  {
    id: 'scene-3',
    label: 'Hand-Set Kundan & Burmese Ruby Craftsmanship',
    image: PHOTOS.bridal3,
    motion: 'scale(1.06) translate3d(-0.8%, 0.6%, 0)'
  },
  {
    id: 'scene-4',
    label: 'Lahore Atelier 916 Hallmarked Filigree',
    image: PHOTOS.catNecklaces,
    motion: 'scale(1.07) translate3d(0.8%, -0.6%, 0)'
  },
  {
    id: 'scene-5',
    label: 'Golden Light Sweep Over Heritage Heirloom',
    image: PHOTOS.catGold,
    motion: 'scale(1.06) translate3d(0, -0.8%, 0)'
  }
];

const ALL_MATERIALS = ['All', 'Gold', 'Diamond'];

const ALL_CATEGORIES = [
  'All',
  'Rings',
  'Earrings',
  'Necklaces',
  'Pendants',
  'Bangles',
  'Bracelets',
  'Nosepins',
  'Watches'
];

const MEGA_MENU_CONFIG = {
  Gold: {
    categories: ALL_CATEGORIES,
    featuredImage: PHOTOS.bridal1,
    featuredTitle: '22K Heritage Bridal & Couture',
    featuredSubtitle: 'Hand-granulated 916 hallmarked yellow gold crafted in our Lahore atelier.',
    thumbnails: {
      Rings: PHOTOS.catRings,
      Earrings: PHOTOS.catEarrings,
      Necklaces: PHOTOS.catNecklaces,
      Pendants: PHOTOS.catPendants,
      Bangles: PHOTOS.catBangles,
      Bracelets: PHOTOS.catBracelets,
      Nosepins: PHOTOS.catNosepins,
      Watches: PHOTOS.catWatches
    }
  },
  Diamond: {
    categories: ALL_CATEGORIES,
    featuredImage: PHOTOS.catDiamond,
    featuredTitle: 'GIA Certified VVS-EF Solitaires',
    featuredSubtitle: 'Ethically sourced conflict-free diamonds set in solid 18K white, yellow, and rose gold.',
    thumbnails: {
      Rings: PHOTOS.catDiamond,
      Earrings: PHOTOS.earringAlt1,
      Necklaces: PHOTOS.necklaceAlt1,
      Pendants: PHOTOS.pendant2,
      Bangles: PHOTOS.bangleAlt1,
      Bracelets: PHOTOS.catBracelets,
      Nosepins: PHOTOS.catNosepins,
      Watches: PHOTOS.watchAlt1
    }
  }
};

const INITIAL_SHOP_CATEGORIES = [
  { id: 'cat-1', title: 'Gold', material: 'Gold', category: 'All', image: PHOTOS.catGold },
  { id: 'cat-2', title: 'Diamond', material: 'Diamond', category: 'All', image: PHOTOS.catDiamond },
  { id: 'cat-3', title: 'Rings', material: 'All', category: 'Rings', image: PHOTOS.catRings },
  { id: 'cat-4', title: 'Earrings', material: 'All', category: 'Earrings', image: PHOTOS.catEarrings },
  { id: 'cat-5', title: 'Necklaces', material: 'All', category: 'Necklaces', image: PHOTOS.catNecklaces },
  { id: 'cat-6', title: 'Bangles', material: 'All', category: 'Bangles', image: PHOTOS.catBangles },
  { id: 'cat-7', title: 'Bracelets', material: 'All', category: 'Bracelets', image: PHOTOS.catBracelets },
  { id: 'cat-8', title: 'Nosepins', material: 'All', category: 'Nosepins', image: PHOTOS.catNosepins },
  { id: 'cat-9', title: 'Watches', material: 'All', category: 'Watches', image: PHOTOS.catWatches }
];

const INITIAL_COLLECTIONS = [
  {
    id: 'col-1',
    name: 'Bridal Couture',
    subtitle: 'Regal 22K Kundan, Polki, and ruby necklaces balanced for nikah and baraat.',
    image: PHOTOS.bridal1
  },
  {
    id: 'col-2',
    name: 'Heritage Gold',
    subtitle: 'Hand-engraved 916 gold karas, jhumkas, and Rawa filigree passed down across generations.',
    image: PHOTOS.catGold
  },
  {
    id: 'col-3',
    name: 'Diamond Elegance',
    subtitle: 'GIA-certified VVS-EF solitaires and architectural tennis silhouettes in 18K gold.',
    image: PHOTOS.catDiamond
  },
  {
    id: 'col-4',
    name: 'Signature Pieces',
    subtitle: 'One-of-a-kind collector creations signed by Zayvarat master karigars.',
    image: PHOTOS.bridal3
  },
  {
    id: 'col-5',
    name: 'Timeless Classics',
    subtitle: 'Understated daily luxury—solitaire studs, delicate chains, and eternity bands.',
    image: PHOTOS.catNecklaces
  },
  {
    id: 'col-6',
    name: 'Contemporary Luxury',
    subtitle: 'Sculptural 18K rose gold timepieces, cuffs, and modern cocktail rings.',
    image: PHOTOS.catWatches
  }
];

const INITIAL_PRODUCTS = [
  {
    id: 'ZV-GD-NK-01',
    sku: 'ZV-22K-NK01',
    name: 'Maharani Gulbahar 22K Bridal Choker & Rani Haar',
    price: 1680000,
    material: 'Gold',
    categories: ['Necklaces', 'Earrings'],
    metalType: '22K Hallmarked Yellow Gold (916)',
    collection: 'Bridal Couture',
    productType: 'Bridal Necklace Suite',
    stoneType: 'Uncut Polki, Burmese Rubies & Basra-Style Pearls',
    weight: '94.50 Grams',
    sizes: ['Adjustable Silk Dori (15–22 in)'],
    stock: 2,
    isAvailable: true,
    badge: 'Signature Bridal',
    isNew: true,
    isBestSeller: true,
    isSignature: true,
    images: [PHOTOS.bridal1, PHOTOS.bridal2, PHOTOS.catNecklaces],
    description:
      'Hand-forged in 22K hallmarked yellow gold, the Maharani Gulbahar bridal suite unites a structured Kundan choker, a cascading satlada rani haar, and matching jhumkas.',
    specs: {
      purity: '22K (916 Hallmark)',
      grossWeight: '94.50 Grams',
      stoneDetails: 'Hand-set Uncut Polki & Natural Ruby Drops',
      craftsmanship: 'Lahore Master Karigar Handwork'
    }
  },
  {
    id: 'ZV-DM-NK-02',
    sku: 'ZV-18K-NK02',
    name: 'Noor-e-Sahar VVS Diamond Cascade Necklace',
    price: 1420000,
    material: 'Diamond',
    categories: ['Necklaces'],
    metalType: '18K Solid White Gold',
    collection: 'Diamond Elegance',
    productType: 'Diamond Necklace',
    stoneType: 'GIA Certified VVS1-EF Round & Pear Diamonds (6.40 ct)',
    weight: '38.20 Grams',
    sizes: ['16 Inches', '18 Inches'],
    stock: 3,
    isAvailable: true,
    badge: 'Bestseller',
    isNew: false,
    isBestSeller: true,
    isSignature: true,
    images: [PHOTOS.catNecklaces, PHOTOS.necklaceAlt1, PHOTOS.bridal3],
    description:
      'A fluid river of graduated VVS-EF diamonds culminating in a detachable pear-cut solitaire drop, engineered for effortless drape.',
    specs: {
      purity: '18K Solid White Gold',
      diamondWeight: '6.40 Carats Total (GIA Certified)',
      clarityColor: 'VVS1 / E-F',
      clasp: 'Hidden Double-Safety Box Clasp'
    }
  },
  {
    id: 'ZV-DM-RG-03',
    sku: 'ZV-18K-RG03',
    name: 'Empress Oval Halo Solitaire Ring',
    price: 545000,
    material: 'Diamond',
    categories: ['Rings'],
    metalType: '18K White & Rose Gold',
    collection: 'Diamond Elegance',
    productType: 'Solitaire Ring',
    stoneType: '1.25 ct Oval GIA Diamond + Micro-Pavé Halo',
    weight: '5.40 Grams',
    sizes: ['PK 11', 'PK 12', 'PK 13', 'PK 14', 'PK 15'],
    stock: 4,
    isAvailable: true,
    badge: 'Bestseller',
    isNew: true,
    isBestSeller: true,
    isSignature: false,
    images: [PHOTOS.catDiamond, PHOTOS.ringAlt1, PHOTOS.ringAlt2],
    description:
      'An elongated 1.25-carat oval center diamond framed by a luminous micro-pavé halo and cathedral gallery.',
    specs: {
      purity: '18K Hallmarked Gold',
      centerStone: '1.25 ct Oval Cut (GIA Certified)',
      clarityColor: 'VVS2 / F',
      bandWidth: '1.8 mm Tapered Shank'
    }
  },
  {
    id: 'ZV-GD-RG-04',
    sku: 'ZV-22K-RG04',
    name: 'Zardozi Filigree 22K Dome Cocktail Ring',
    price: 165000,
    material: 'Gold',
    categories: ['Rings'],
    metalType: '22K Hallmarked Yellow Gold',
    collection: 'Heritage Gold',
    productType: 'Statement Ring',
    stoneType: 'Natural Emerald Cabochon & Rawa Granulation',
    weight: '11.80 Grams',
    sizes: ['PK 11', 'PK 12', 'PK 13', 'PK 14'],
    stock: 6,
    isAvailable: true,
    badge: 'New Arrival',
    isNew: true,
    isBestSeller: false,
    isSignature: false,
    images: [PHOTOS.catRings, PHOTOS.ringAlt2, PHOTOS.catGold],
    description:
      'Inspired by Mughal architectural domes, hand-textured with micro-gold beads around a deep Zambian emerald center.',
    specs: {
      purity: '22K (916 Hallmark)',
      grossWeight: '11.80 Grams',
      stoneDetails: 'Natural Emerald Centerpiece'
    }
  },
  {
    id: 'ZV-GD-ER-05',
    sku: 'ZV-22K-ER05',
    name: 'Shahi Jhumka 22K Pearl & Ruby Earrings',
    price: 285000,
    material: 'Gold',
    categories: ['Earrings'],
    metalType: '22K Hallmarked Yellow Gold',
    collection: 'Bridal Couture',
    productType: 'Jhumka Earrings',
    stoneType: 'Uncut Polki, Ruby Beads & Cultured Pearls',
    weight: '22.40 Grams',
    sizes: ['Standard Post & Screw Back'],
    stock: 5,
    isAvailable: true,
    badge: 'Bestseller',
    isNew: false,
    isBestSeller: true,
    isSignature: false,
    images: [PHOTOS.catEarrings, PHOTOS.bridal1, PHOTOS.earringAlt1],
    description:
      'Classic bell-shaped Pakistani bridal jhumkas suspended from lotus-petal Polki studs with hand-strung pearl fringes.',
    specs: {
      purity: '22K (916 Hallmark)',
      grossWeight: '22.40 Grams',
      closure: 'Reinforced Ear-Support Screw Back'
    }
  },
  {
    id: 'ZV-DM-ER-06',
    sku: 'ZV-18K-ER06',
    name: 'Chandbali Cascade VVS Diamond Drops',
    price: 410000,
    material: 'Diamond',
    categories: ['Earrings'],
    metalType: '18K Solid White Gold',
    collection: 'Diamond Elegance',
    productType: 'Drop Earrings',
    stoneType: 'VVS1-EF Marquise & Round Diamonds (2.85 ct)',
    weight: '12.60 Grams',
    sizes: ['Standard Post & Alpa Lock'],
    stock: 4,
    isAvailable: true,
    badge: 'New Arrival',
    isNew: true,
    isBestSeller: false,
    isSignature: false,
    images: [PHOTOS.earringAlt1, PHOTOS.catEarrings, PHOTOS.catDiamond],
    description:
      'Crescent Chandbali silhouettes reimagined with articulated marquise and brilliant-cut diamonds that catch candlelight with every turn.',
    specs: {
      purity: '18K Solid White Gold',
      diamondWeight: '2.85 Carats Total',
      clarityColor: 'VVS1 / E-F'
    }
  },
  {
    id: 'ZV-GD-PD-07',
    sku: 'ZV-22K-PD07',
    name: 'Aftab-e-Lahore 22K Medallion Pendant Set',
    price: 195000,
    material: 'Gold',
    categories: ['Pendants', 'Necklaces'],
    metalType: '22K Hallmarked Yellow Gold',
    collection: 'Heritage Gold',
    productType: 'Pendant & Chain',
    stoneType: 'Rubies & Hand-Engraved Gold',
    weight: '14.20 Grams',
    sizes: ['18 Inches Chain'],
    stock: 7,
    isAvailable: true,
    badge: null,
    isNew: false,
    isBestSeller: false,
    isSignature: false,
    images: [PHOTOS.catPendants, PHOTOS.catGold, PHOTOS.catNecklaces],
    description:
      'A sunburst 22K gold medallion suspended from a delicate hand-linked wheat chain.',
    specs: {
      purity: '22K (916 Hallmark)',
      grossWeight: '14.20 Grams',
      chainLength: '18 Inches'
    }
  },
  {
    id: 'ZV-DM-PD-08',
    sku: 'ZV-18K-PD08',
    name: 'Lotus Petal VVS Diamond Pendant & Chain',
    price: 295000,
    material: 'Diamond',
    categories: ['Pendants'],
    metalType: '18K Rose Gold',
    collection: 'Timeless Classics',
    productType: 'Diamond Pendant',
    stoneType: 'VVS1-EF Diamonds (1.45 ct)',
    weight: '7.90 Grams',
    sizes: ['16-18 Inches Adjustable'],
    stock: 5,
    isAvailable: true,
    badge: 'Bestseller',
    isNew: false,
    isBestSeller: true,
    isSignature: false,
    images: [PHOTOS.pendant2, PHOTOS.catPendants, PHOTOS.necklaceAlt1],
    description:
      'Delicate open-work lotus petals paved in brilliant-cut diamonds on a warm 18K rose gold cable chain.',
    specs: {
      purity: '18K Solid Rose Gold',
      diamondWeight: '1.45 Carats Total',
      clarityColor: 'VVS1 / E-F'
    }
  },
  {
    id: 'ZV-GD-BG-09',
    sku: 'ZV-22K-BG09',
    name: 'Nawabzada Pair of 22K Engraved Bridal Karas',
    price: 620000,
    material: 'Gold',
    categories: ['Bangles'],
    metalType: '22K Hallmarked Yellow Gold',
    collection: 'Bridal Couture',
    productType: 'Pair of Bangles (2 pcs)',
    stoneType: 'Uncut Polki & Emerald Accents',
    weight: '46.00 Grams (Pair)',
    sizes: ['2.4 (Small)', '2.6 (Medium)', '2.8 (Large)'],
    stock: 3,
    isAvailable: true,
    badge: 'Heritage Pair',
    isNew: false,
    isBestSeller: false,
    isSignature: true,
    images: [PHOTOS.catBangles, PHOTOS.bangleAlt1, PHOTOS.catGold],
    description:
      'A matched pair of hinged 22K bridal karas featuring intricate chiseled floral scrollwork and concealed screw-pin clasps.',
    specs: {
      purity: '22K (916 Hallmark)',
      grossWeight: '46.00 Grams (Pair of 2)',
      clasp: 'Hidden Screw Hinge'
    }
  },
  {
    id: 'ZV-DM-BG-10',
    sku: 'ZV-18K-BG10',
    name: 'Celeste 18K Diamond Oval Hinged Bangle',
    price: 485000,
    material: 'Diamond',
    categories: ['Bangles'],
    metalType: '18K Solid Yellow Gold',
    collection: 'Contemporary Luxury',
    productType: 'Diamond Bangle',
    stoneType: 'VVS1-EF Baguette & Round Diamonds (3.10 ct)',
    weight: '19.50 Grams',
    sizes: ['2.4 (Small)', '2.6 (Medium)'],
    stock: 4,
    isAvailable: true,
    badge: null,
    isNew: false,
    isBestSeller: false,
    isSignature: false,
    images: [PHOTOS.bangleAlt1, PHOTOS.catBangles, PHOTOS.catBracelets],
    description:
      'Ergonomically contoured oval bangle set with alternating baguette and round brilliant diamonds.',
    specs: {
      purity: '18K Solid Yellow Gold',
      diamondWeight: '3.10 Carats Total',
      clarityColor: 'VVS1 / E-F'
    }
  },
  {
    id: 'ZV-DM-BR-11',
    sku: 'ZV-18K-BR11',
    name: 'Riviera 4-Prong VVS Diamond Tennis Bracelet',
    price: 690000,
    material: 'Diamond',
    categories: ['Bracelets'],
    metalType: '18K Solid White Gold',
    collection: 'Timeless Classics',
    productType: 'Tennis Bracelet',
    stoneType: '52 GIA-Graded Round Brilliant Diamonds (5.20 ct)',
    weight: '16.80 Grams',
    sizes: ['6.5 Inches', '7.0 Inches'],
    stock: 4,
    isAvailable: true,
    badge: 'Bestseller',
    isNew: false,
    isBestSeller: true,
    isSignature: false,
    images: [PHOTOS.catBracelets, PHOTOS.bangleAlt1, PHOTOS.catDiamond],
    description:
      'Fifty-two matched round brilliant diamonds articulated in low-profile four-prong platinum-white gold baskets.',
    specs: {
      purity: '18K Solid White Gold',
      diamondWeight: '5.20 Carats Total',
      clarityColor: 'VVS1 / E-F'
    }
  },
  {
    id: 'ZV-GD-BR-12',
    sku: 'ZV-22K-BR12',
    name: 'Sultana 22K Woven Mesh Link Bracelet',
    price: 235000,
    material: 'Gold',
    categories: ['Bracelets'],
    metalType: '22K Hallmarked Yellow Gold',
    collection: 'Heritage Gold',
    productType: 'Chain Bracelet',
    stoneType: 'Pure 22K Satin & Mirror Finish Gold',
    weight: '17.40 Grams',
    sizes: ['6.75 Inches', '7.25 Inches'],
    stock: 6,
    isAvailable: true,
    badge: null,
    isNew: false,
    isBestSeller: false,
    isSignature: false,
    images: [PHOTOS.catBracelets, PHOTOS.catGold, PHOTOS.catBangles],
    description:
      'Supple hand-braided 22K gold links finished with a box clasp and safety chain.',
    specs: {
      purity: '22K (916 Hallmark)',
      grossWeight: '17.40 Grams'
    }
  },
  {
    id: 'ZV-GD-NP-13',
    sku: 'ZV-22K-NP13',
    name: 'Gul-e-Rana 22K Bridal Nath & Pearl Chain',
    price: 115000,
    material: 'Gold',
    categories: ['Nosepins'],
    metalType: '22K Hallmarked Yellow Gold',
    collection: 'Bridal Couture',
    productType: 'Bridal Nath',
    stoneType: 'Uncut Polki, Ruby & Seed Pearls',
    weight: '8.30 Grams',
    sizes: ['Clip-On / Pierced Universal'],
    stock: 8,
    isAvailable: true,
    badge: null,
    isNew: false,
    isBestSeller: false,
    isSignature: false,
    images: [PHOTOS.catNosepins, PHOTOS.bridal2, PHOTOS.catGold],
    description:
      'An heirloom bridal nath adorned with a floral Polki motif and a delicate triple-strand pearl sahara chain.',
    specs: {
      purity: '22K (916 Hallmark)',
      grossWeight: '8.30 Grams'
    }
  },
  {
    id: 'ZV-DM-NP-14',
    sku: 'ZV-18K-NP14',
    name: 'Noor Solitaire 0.25 ct Diamond Nosepin',
    price: 88000,
    material: 'Diamond',
    categories: ['Nosepins'],
    metalType: '18K White or Yellow Gold',
    collection: 'Timeless Classics',
    productType: 'Diamond Nose Stud',
    stoneType: '0.25 ct VVS1-E Round Brilliant Diamond',
    weight: '1.15 Grams',
    sizes: ['Screw-Back Pin'],
    stock: 10,
    isAvailable: true,
    badge: null,
    isNew: false,
    isBestSeller: false,
    isSignature: false,
    images: [PHOTOS.catNosepins, PHOTOS.catDiamond, PHOTOS.ringAlt1],
    description:
      'A crisp 0.25-carat VVS1-E solitaire diamond set in a secure low-profile bezel with comfortable screw-back threading.',
    specs: {
      purity: '18K Solid Gold',
      diamondWeight: '0.25 Carat (VVS1 / E)'
    }
  },
  {
    id: 'ZV-GD-WT-15',
    sku: 'ZV-18K-WT15',
    name: 'Aurelia 18K Solid Rose Gold Dress Timepiece',
    price: 980000,
    material: 'Gold',
    categories: ['Watches'],
    metalType: '18K Solid Rose Gold Case & Clasp',
    collection: 'Contemporary Luxury',
    productType: 'Luxury Dress Watch',
    stoneType: 'Mother-of-Pearl Dial & Sapphire Crystal',
    weight: '64.00 Grams',
    sizes: ['34mm Case · Alligator Leather Strap'],
    stock: 2,
    isAvailable: true,
    badge: 'Limited Atelier Edition',
    isNew: true,
    isBestSeller: false,
    isSignature: false,
    images: [PHOTOS.catWatches, PHOTOS.watchAlt1, PHOTOS.catGold],
    description:
      'Housed in a slim 18K solid rose gold case with a guilloché mother-of-pearl dial and Swiss precision movement.',
    specs: {
      caseMaterial: '18K Solid Rose Gold (34mm)',
      movement: 'Swiss Calibre High-Precision Quartz',
      crystal: 'Anti-Reflective Sapphire'
    }
  },
  {
    id: 'ZV-DM-WT-16',
    sku: 'ZV-18K-WT16',
    name: 'Imperiale 18K White Gold Diamond-Bezel Watch',
    price: 1350000,
    material: 'Diamond',
    categories: ['Watches'],
    metalType: '18K Solid White Gold',
    collection: 'Contemporary Luxury',
    productType: 'Diamond Jewellery Watch',
    stoneType: '48 VVS-EF Bezel Diamonds (1.90 ct)',
    weight: '72.50 Grams',
    sizes: ['32mm Case · Integrated White Gold Link'],
    stock: 2,
    isAvailable: true,
    badge: null,
    isNew: false,
    isBestSeller: false,
    isSignature: false,
    images: [PHOTOS.watchAlt1, PHOTOS.catWatches, PHOTOS.catDiamond],
    description:
      'Crowned with 48 VVS-EF brilliant-cut diamonds along the bezel and diamond hour markers on a sunburst silver dial.',
    specs: {
      caseMaterial: '18K Solid White Gold (32mm)',
      diamondWeight: '1.90 Carats VVS-EF',
      waterResistance: '3 ATM'
    }
  }
];

const INITIAL_BLOGS = [
  {
    id: 'blog-1',
    category: 'Bridal Styling',
    title: 'Layering a Choker and Rani Haar for Your Baraat',
    date: 'November 2026',
    image: PHOTOS.bridal2,
    excerpt:
      'How to balance neckline proportions, bridal dupatta draping, and jhumka weight for effortless poise.',
    content:
      'A classic Pakistani bridal ensemble achieves harmony when each jewel occupies its own visual tier. Begin with a structured 22K Kundan or Polki choker resting cleanly along the collarbone, leaving two inches of breathing room before introducing a longer Satlada or Rani Haar.\n\nEnsure the metal tone and gemstone palette—whether Burmese rubies, Zambian emeralds, or uncut Polki—echo the embroidery of your bridal couture without competing with it.'
  },
  {
    id: 'blog-2',
    category: 'Gold Jewellery Guide',
    title: 'Understanding 22K (916) vs. 18K Gold in Fine Jewellery',
    date: 'October 2026',
    image: PHOTOS.catGold,
    excerpt:
      'Why heirloom bridal suites are crafted in rich 22K gold while intricate diamond pavé demands 18K strength.',
    content:
      '22K gold (91.6% pure gold, stamped 916) offers the unmistakable warm, buttery lustre prized in South Asian bridal craftsmanship and traditional Rawa granulation.\n\nFor GIA-certified diamond solitaires and micro-pavé settings, 18K gold (75% pure gold alloyed for structural tensile strength) secures prongs with uncompromising longevity.'
  },
  {
    id: 'blog-3',
    category: 'Diamond Guide',
    title: 'Evaluating VVS Clarity and Cut Brilliance in Solitaires',
    date: 'October 2026',
    image: PHOTOS.catDiamond,
    excerpt:
      'A collector’s guide to reading GIA certificates and selecting diamonds with superior fire and scintillation.',
    content:
      'While color and clarity define rarity, Cut grade governs how light enters and returns through the crown of a diamond. At Zayvarat, every solitaire is curated in VVS1–VVS2 clarity and E–F colorless grades with Excellent symmetry and polish.'
  },
  {
    id: 'blog-4',
    category: 'Jewellery Care',
    title: 'Preserving 22K Gold, Uncut Polki & Pearls Across Generations',
    date: 'September 2026',
    image: PHOTOS.craftsmanship,
    excerpt:
      'Essential storage, cleaning, and annual inspection rituals to protect delicate foil-backed Polki and pearls.',
    content:
      'Always store Polki and pearl creations individually in soft velvet compartments so harder gemstones like diamonds cannot scratch softer surfaces. Keep uncut Polki away from water and ultrasonic cleaners, and visit our Lahore, Karachi, or Islamabad salons annually for complimentary inspection.'
  },
  {
    id: 'blog-5',
    category: 'Gift Inspiration',
    title: 'Milestone Heirlooms: Nikah, Anniversary & Graduation Gifts',
    date: 'September 2026',
    image: PHOTOS.catPendants,
    excerpt:
      'Meaningful diamond pendants, eternity bands, and 18K rose gold timepieces chosen to mark life’s chapters.',
    content:
      'From a 0.25-carat VVS diamond nosepin or lotus pendant to an 18K solid rose gold dress watch, milestone jewellery carries enduring emotional and intrinsic value.'
  },
  {
    id: 'blog-6',
    category: 'Jewellery Trends',
    title: 'The Return of Heritage Rawa Granulation & Minimalist Solitaires',
    date: 'August 2026',
    image: PHOTOS.catBangles,
    excerpt:
      'Modern collectors are pairing centuries-old goldsmithing textures with clean architectural diamond lines.',
    content:
      'This season sees brides and collectors uniting a single statement pair of 22K Rawa-granulated karas with sleek, contemporary 18K white gold diamond studs.'
  }
];

const INITIAL_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Ayesha K. (Sample Patron)',
    location: 'Lahore',
    piece: 'Maharani Gulbahar 22K Bridal Suite',
    rating: 5,
    quote:
      'The weight distribution on my bridal choker and jhumkas was extraordinary—I wore the entire suite throughout my baraat in complete comfort.'
  },
  {
    id: 'test-2',
    name: 'Dr. Omar & Sana M. (Sample Patrons)',
    location: 'Islamabad',
    piece: 'Empress Oval Halo Solitaire Ring',
    rating: 5,
    quote:
      'Transparent GIA documentation, unhurried private consultation, and impeccable craftsmanship. Every detail felt worthy of a family heirloom.'
  },
  {
    id: 'test-3',
    name: 'Mehreen T. (Sample Patron)',
    location: 'Karachi',
    piece: 'Nawabzada 22K Engraved Bridal Karas',
    rating: 5,
    quote:
      'The chiseled goldwork and hidden screw clasp on the karas rival museum pieces. Zayvarat remains our family’s trusted jeweller.'
  }
];

const INITIAL_COUPONS = [
  {
    code: 'ZAYVARAT10',
    discountPercent: 10,
    description: '10% Private Circle Privilege'
  },
  {
    code: 'BRIDAL50K',
    discountFixed: 50000,
    description: 'PKR 50,000 Bridal Couture Privilege'
  }
];

// ============================================================================
// REUSABLE 3D PERSPECTIVE TILT, SCROLL REVEAL & THREE.JS HERO STAGE
// ============================================================================

function Tilt3DCard({ children, className = '', maxTilt = 7, glare = true }) {
  const cardRef = React.useRef(null);
  const [transformStyle, setTransformStyle] = useState(
    'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - y) * (maxTilt * 2);
    setTransformStyle(
      `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`
    );
    setGlarePos({ x: x * 100, y: y * 100, opacity: 0.22 });
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transformStyle: 'preserve-3d',
        transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)'
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {glare && (
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(246, 217, 146, 0.45), transparent 62%)`
          }}
        />
      )}
    </div>
  );
}

function Reveal3D({ children, className = '', delay = 0, direction = 'up' }) {
  const ref = React.useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const initialTransform =
    direction === 'left'
      ? 'perspective(1200px) translate3d(-28px, 16px, -40px) rotateY(7deg)'
      : direction === 'right'
      ? 'perspective(1200px) translate3d(28px, 16px, -40px) rotateY(-7deg)'
      : 'perspective(1200px) translate3d(0, 32px, -45px) rotateX(6deg)';

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'perspective(1200px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)'
          : initialTransform,
        transition: `opacity 900ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 950ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        transformStyle: 'preserve-3d'
      }}
      className={className}
    >
      {children}
    </div>
  );
}

function HeroThreeJewelleryStage() {
  const mountRef = React.useRef(null);

  useEffect(() => {
    let cleanupFn = null;
    let cancelled = false;

    const initScene = () => {
      if (cancelled || !mountRef.current || !window.THREE) return;
      const THREE = window.THREE;
      const container = mountRef.current;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        38,
        container.clientWidth / Math.max(1, container.clientHeight),
        0.1,
        100
      );
      camera.position.set(0, 0.15, 7.2);

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Warm Luxury Atelier Lighting
      const ambientLight = new THREE.AmbientLight(0xfff4dc, 1.35);
      scene.add(ambientLight);

      const keyLight = new THREE.PointLight(0xf6d992, 3.2, 25);
      keyLight.position.set(4, 4, 5);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xc5a059, 2.4, 25);
      rimLight.position.set(-4, -2, 4);
      scene.add(rimLight);

      // 3D Sculpted Gold Solitaire Ring + Floating Octahedral Diamonds
      const jewelGroup = new THREE.Group();
      jewelGroup.position.set(2.1, -0.05, 0);
      scene.add(jewelGroup);

      const goldMaterial = new THREE.MeshStandardMaterial({
        color: 0xd8b467,
        metalness: 0.92,
        roughness: 0.18
      });

      const diamondMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.1,
        roughness: 0.04,
        transmission: 0.85,
        transparent: true,
        opacity: 0.92
      });

      const outerBand = new THREE.Mesh(
        new THREE.TorusGeometry(1.18, 0.085, 32, 100),
        goldMaterial
      );
      outerBand.rotation.x = 0.55;
      outerBand.rotation.y = -0.35;
      jewelGroup.add(outerBand);

      const innerHalo = new THREE.Mesh(
        new THREE.TorusGeometry(0.92, 0.032, 24, 90),
        goldMaterial
      );
      innerHalo.rotation.x = -0.45;
      innerHalo.rotation.y = 0.4;
      jewelGroup.add(innerHalo);

      const crownDiamond = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.42, 0),
        diamondMaterial
      );
      crownDiamond.position.set(0, 1.24, 0.18);
      jewelGroup.add(crownDiamond);

      // Floating Gold Dust Motes
      const dustGeometry = new THREE.BufferGeometry();
      const dustCount = 55;
      const positions = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 9;
        positions[i + 1] = (Math.random() - 0.5) * 5;
        positions[i + 2] = (Math.random() - 0.5) * 4;
      }
      dustGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const dustMaterial = new THREE.PointsMaterial({
        color: 0xf6d992,
        size: 0.045,
        transparent: true,
        opacity: 0.65
      });
      const dustParticles = new THREE.Points(dustGeometry, dustMaterial);
      scene.add(dustParticles);

      let mouseX = 0;
      let mouseY = 0;
      const onPointerMove = (e) => {
        const rect = container.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.7;
        mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.5;
      };
      window.addEventListener('mousemove', onPointerMove);

      const onResize = () => {
        if (!container) return;
        camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
        jewelGroup.position.x = container.clientWidth < 768 ? 0.6 : 2.1;
      };
      onResize();
      window.addEventListener('resize', onResize);

      let frameId = 0;
      const clock = new THREE.Clock();
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();
        jewelGroup.rotation.y = elapsed * 0.35 + mouseX;
        jewelGroup.rotation.x = Math.sin(elapsed * 0.6) * 0.15 + mouseY;
        crownDiamond.rotation.y = -elapsed * 0.85;
        innerHalo.rotation.z = elapsed * 0.4;
        dustParticles.rotation.y = elapsed * 0.05;
        renderer.render(scene, camera);
      };
      animate();

      cleanupFn = () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener('mousemove', onPointerMove);
        window.removeEventListener('resize', onResize);
        renderer.dispose();
      };
    };

    if (window.THREE) {
      initScene();
    } else {
      const existingScript = document.querySelector('script[data-three-zayvarat]');
      if (existingScript) {
        existingScript.addEventListener('load', initScene);
      } else {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
        script.async = true;
        script.setAttribute('data-three-zayvarat', 'true');
        script.onload = initScene;
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (cleanupFn) cleanupFn();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0 z-[5] opacity-75"
      aria-hidden="true"
    />
  );
}

// ============================================================================
// REUSABLE IMAGE WITH SKELETON & FALLBACK HANDLING
// ============================================================================

function LuxuryImage({ src, alt, className = '', fallback = PHOTOS.catGold, onClick }) {
  const [loaded, setLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
    setLoaded(false);
  }, [src]);

  return (
    <div className="relative w-full h-full bg-[#EFEAE1] overflow-hidden" onClick={onClick}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#EFEAE1] via-[#F7F3EC] to-[#EFEAE1]" />
      )}
      <img
        src={imgSrc}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (imgSrc !== fallback) setImgSrc(fallback);
          setLoaded(true);
        }}
        className={`${className} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation & UI Overlay State
  const [currentRoute, setCurrentRoute] = useState({ page: 'home', params: {} });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Store Catalogue & CMS State (Editable by Authorized Admin)
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [shopCategories, setShopCategories] = useState(INITIAL_SHOP_CATEGORIES);
  const [collections, setCollections] = useState(INITIAL_COLLECTIONS);
  const [blogs, setBlogs] = useState(INITIAL_BLOGS);
  const [testimonials, setTestimonials] = useState(INITIAL_TESTIMONIALS);
  const [coupons, setCoupons] = useState(INITIAL_COUPONS);
  const [heroConfig, setHeroConfig] = useState(DEFAULT_HERO_VIDEO);

  // Persistent Session State: Cart, Wishlist & Recently Viewed
  const [cart, setCart] = useState([
    { productId: 'ZV-DM-ER-06', quantity: 1, selectedSize: 'Standard Post & Alpa Lock' }
  ]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [wishlist, setWishlist] = useState(['ZV-GD-NK-01', 'ZV-DM-RG-03']);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState(['ZV-DM-RG-03', 'ZV-GD-BG-10']);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState(null);

  // Quick View & Toast State
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toast, setToast] = useState(null);

  // User Authentication & Admin Authorization State
  const [currentUser, setCurrentUser] = useState(null);
  const [registeredUsers, setRegisteredUsers] = useState([
    {
      id: 'USR-1001',
      name: 'Zara Hayat',
      email: 'zara.hayat@example.pk',
      phone: '+92 300 1234567',
      role: 'customer',
      addresses: [
        {
          id: 'ADDR-1',
          label: 'Lahore Residence',
          recipient: 'Zara Hayat',
          street: 'House 42-B, Block K, Gulberg II',
          city: 'Lahore',
          postalCode: '54660',
          phone: '+92 300 1234567'
        }
      ]
    },
    {
      id: 'ADM-0001',
      name: 'Atelier Director',
      email: 'admin@zayvarat.pk',
      phone: '+92 42 3575 8890',
      role: 'admin',
      addresses: []
    }
  ]);

  // Orders State
  const [orders, setOrders] = useState([
    {
      id: 'ZV-ORD-8841',
      date: '2026-11-10',
      customerName: 'Zara Hayat',
      customerEmail: 'zara.hayat@example.pk',
      customerPhone: '+92 300 1234567',
      shippingAddress: 'House 42-B, Block K, Gulberg II, Lahore',
      deliveryMethod: 'Insured Armoured Courier (Complimentary)',
      paymentMethod: 'Bank Wire / RTGS Transfer (Configurable Gateway)',
      status: 'Delivered',
      subtotal: 295000,
      discount: 0,
      shipping: 0,
      total: 295000,
      items: [
        {
          productId: 'ZV-DM-PD-08',
          name: 'Lotus Petal VVS Diamond Pendant & Chain',
          price: 295000,
          quantity: 1,
          selectedSize: '16-18 Inches Adjustable',
          image: PHOTOS.pendant2
        }
      ]
    }
  ]);

  // SEO Document Title & Metadata Sync
  useEffect(() => {
    if (currentRoute.page === 'product' && currentRoute.params.productId) {
      const p = products.find((item) => item.id === currentRoute.params.productId);
      if (p) {
        document.title = `${p.name} | ZAYVARAT Fine Jewellery Pakistan`;
        setRecentlyViewedIds((prev) => [p.id, ...prev.filter((id) => id !== p.id)].slice(0, 6));
      }
    } else if (currentRoute.page === 'collection') {
      document.title = `${currentRoute.params.title || 'Collections'} | ZAYVARAT`;
    } else {
      document.title = 'ZAYVARAT | Est. 1984 · Fine Pakistani Haute Joaillerie';
    }
  }, [currentRoute, products]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveMegaMenu(null);
    setMobileMenuOpen(false);
  }, [currentRoute]);

  const showNotification = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const navigate = (page, params = {}) => {
    setCurrentRoute({ page, params });
  };

  // Cart & Wishlist Handlers
  const addToCart = (product, quantity = 1, selectedSize = null) => {
    const size = selectedSize || (product.sizes && product.sizes[0]) || 'Standard';
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === product.id && i.selectedSize === size);
      if (idx > -1) {
        const next = [...prev];
        next[idx].quantity += quantity;
        return next;
      }
      return [...prev, { productId: product.id, quantity, selectedSize: size }];
    });
    showNotification(`Added "${product.name}" to your shopping bag.`);
    setCartDrawerOpen(true);
  };

  const updateCartQuantity = (productId, selectedSize, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.selectedSize === selectedSize) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (productId, selectedSize) => {
    setCart((prev) =>
      prev.filter((i) => !(i.productId === productId && i.selectedSize === selectedSize))
    );
    showNotification('Removed piece from your shopping bag.', 'info');
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showNotification('Removed from your wishlist.', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showNotification('Saved to your personal wishlist.');
        return [...prev, productId];
      }
    });
  };

  const cartItemsDetailed = useMemo(() => {
    return cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return { ...item, product, lineTotal: product.price * item.quantity };
      })
      .filter(Boolean);
  }, [cart, products]);

  const cartCount = useMemo(
    () => cartItemsDetailed.reduce((sum, item) => sum + item.quantity, 0),
    [cartItemsDetailed]
  );

  const cartSubtotal = useMemo(
    () => cartItemsDetailed.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItemsDetailed]
  );

  const discountAmount = useMemo(() => {
    if (!appliedCoupon || cartSubtotal === 0) return 0;
    if (appliedCoupon.discountPercent) {
      return Math.round((cartSubtotal * appliedCoupon.discountPercent) / 100);
    }
    if (appliedCoupon.discountFixed) {
      return Math.min(cartSubtotal, appliedCoupon.discountFixed);
    }
    return 0;
  }, [appliedCoupon, cartSubtotal]);

  const shippingCost = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    return cartSubtotal - discountAmount >= BRAND.freeShippingThreshold ? 0 : 2500;
  }, [cartSubtotal, discountAmount]);

  const cartTotal = Math.max(0, cartSubtotal - discountAmount + shippingCost);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    const found = coupons.find((c) => c.code.toUpperCase() === code);
    if (found) {
      setAppliedCoupon(found);
      setCouponFeedback({ type: 'success', text: `Applied: ${found.description}` });
      showNotification(`Privilege code ${found.code} applied.`);
    } else {
      setCouponFeedback({ type: 'error', text: 'Invalid code. Try ZAYVARAT10 or BRIDAL50K.' });
    }
  };

  // Full-Catalogue Search
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.categories.some((c) => c.toLowerCase().includes(q)) ||
        p.collection.toLowerCase().includes(q)
    );
  }, [searchQuery, products]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] font-sans-luxury antialiased selection:bg-[#C5A059]/20 selection:text-[#1C1917] flex flex-col overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');
        .font-serif-luxury { font-family: 'Cormorant Garamond', Georgia, serif; }
        .font-sans-luxury { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; }
        @keyframes fadeUpLuxury {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slowBridalPan {
          0% { transform: scale(1) translate3d(0, 0, 0); }
          50% { transform: scale(1.08) translate3d(-1.2%, -0.8%, 0); }
          100% { transform: scale(1) translate3d(0, 0, 0); }
        }
        @keyframes goldenLightSweep {
          0% { transform: translateX(-100%) skewX(-18deg); opacity: 0; }
          45% { opacity: 0.24; }
          100% { transform: translateX(220%) skewX(-18deg); opacity: 0; }
        }
        .animate-luxury-fade { animation: fadeUpLuxury 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .animate-bridal-motion { animation: slowBridalPan 14s ease-in-out infinite; }
        .animate-gold-sweep { animation: goldenLightSweep 7.5s ease-in-out infinite; }
      `}</style>

      {/* Subtle Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-6 z-50 max-w-sm bg-[#1C1917] text-[#FAF8F5] px-5 py-3.5 shadow-2xl border border-[#C5A059]/40 flex items-center gap-3 animate-luxury-fade">
          <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0" />
          <p className="text-xs tracking-wide leading-relaxed">{toast.message}</p>
        </div>
      )}

      {/* Floating WhatsApp Concierge Button */}
      <button
        onClick={() =>
          showNotification(`WhatsApp Concierge (${BRAND.whatsapp}) ready for private appointments.`)
        }
        className="fixed bottom-6 right-6 z-40 bg-[#1C1917] hover:bg-[#9A7B3E] text-[#FAF8F5] border border-[#C5A059]/40 px-4 py-3 shadow-xl flex items-center gap-2.5 transition-colors"
        aria-label="WhatsApp Concierge"
      >
        <MessageCircle className="w-4 h-4 text-[#C5A059]" />
        <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em]">Concierge</span>
      </button>

      {/* =====================================================================
          HEADER, ANNOUNCEMENT BAR & MEGA NAVIGATION
      ===================================================================== */}
      <Header
        heroConfig={heroConfig}
        navigate={navigate}
        activeMegaMenu={activeMegaMenu}
        setActiveMegaMenu={setActiveMegaMenu}
        searchOpen={searchOpen}
        setSearchOpen={setSearchOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        searchResults={searchResults}
        wishlistCount={wishlist.length}
        cartCount={cartCount}
        setCartDrawerOpen={setCartDrawerOpen}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        mobileSubmenu={mobileSubmenu}
        setMobileSubmenu={setMobileSubmenu}
        currentUser={currentUser}
      />

      {/* =====================================================================
          MAIN VIEWPORT
      ===================================================================== */}
      <main className="flex-1">
        {currentRoute.page === 'home' && (
          <HomePage
            heroConfig={heroConfig}
            setHeroConfig={setHeroConfig}
            products={products}
            shopCategories={shopCategories}
            collections={collections}
            blogs={blogs}
            testimonials={testimonials}
            navigate={navigate}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            addToCart={addToCart}
            setQuickViewProduct={setQuickViewProduct}
            showNotification={showNotification}
          />
        )}

        {currentRoute.page === 'collection' && (
          <ProductListingPage
            params={currentRoute.params}
            products={products}
            collections={collections}
            navigate={navigate}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            addToCart={addToCart}
            setQuickViewProduct={setQuickViewProduct}
          />
        )}

        {currentRoute.page === 'product' && (
          <ProductDetailPage
            productId={currentRoute.params.productId}
            products={products}
            recentlyViewedIds={recentlyViewedIds}
            navigate={navigate}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            addToCart={addToCart}
            setQuickViewProduct={setQuickViewProduct}
          />
        )}

        {currentRoute.page === 'checkout' && (
          <CheckoutPage
            cartItemsDetailed={cartItemsDetailed}
            cartSubtotal={cartSubtotal}
            discountAmount={discountAmount}
            shippingCost={shippingCost}
            cartTotal={cartTotal}
            appliedCoupon={appliedCoupon}
            currentUser={currentUser}
            navigate={navigate}
            onPlaceOrder={(newOrder) => {
              setOrders((prev) => [newOrder, ...prev]);
              setCart([]);
              setAppliedCoupon(null);
              showNotification('Order reservation recorded. Concierge confirmation pending.');
            }}
          />
        )}

        {currentRoute.page === 'account' && (
          <AccountPage
            initialTab={currentRoute.params.tab}
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
            registeredUsers={registeredUsers}
            setRegisteredUsers={setRegisteredUsers}
            orders={orders}
            wishlist={wishlist}
            products={products}
            toggleWishlist={toggleWishlist}
            addToCart={addToCart}
            navigate={navigate}
            showNotification={showNotification}
          />
        )}

        {currentRoute.page === 'admin' && (
          <AdminDashboardPage
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
            registeredUsers={registeredUsers}
            products={products}
            setProducts={setProducts}
            shopCategories={shopCategories}
            setShopCategories={setShopCategories}
            collections={collections}
            setCollections={setCollections}
            orders={orders}
            setOrders={setOrders}
            coupons={coupons}
            setCoupons={setCoupons}
            blogs={blogs}
            setBlogs={setBlogs}
            testimonials={testimonials}
            setTestimonials={setTestimonials}
            heroConfig={heroConfig}
            setHeroConfig={setHeroConfig}
            navigate={navigate}
            showNotification={showNotification}
          />
        )}

        {currentRoute.page === 'about' && <AboutPage navigate={navigate} />}
        {currentRoute.page === 'contact' && <ContactPage showNotification={showNotification} />}
        {currentRoute.page === 'blog' && (
          <BlogPage
            blogs={blogs}
            selectedBlogId={currentRoute.params.blogId}
            navigate={navigate}
          />
        )}
        {currentRoute.page === 'policy' && (
          <PolicyPage policyType={currentRoute.params.type} navigate={navigate} />
        )}
      </main>

      {/* =====================================================================
          SLIDE-OUT SHOPPING BAG DRAWER
      ===================================================================== */}
      <CartDrawer
        open={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cartItemsDetailed={cartItemsDetailed}
        cartSubtotal={cartSubtotal}
        discountAmount={discountAmount}
        shippingCost={shippingCost}
        cartTotal={cartTotal}
        appliedCoupon={appliedCoupon}
        couponInput={couponInput}
        setCouponInput={setCouponInput}
        couponFeedback={couponFeedback}
        handleApplyCoupon={handleApplyCoupon}
        removeCoupon={() => {
          setAppliedCoupon(null);
          setCouponFeedback(null);
        }}
        updateCartQuantity={updateCartQuantity}
        removeFromCart={removeFromCart}
        navigate={navigate}
      />

      {/* =====================================================================
          QUICK VIEW MODAL
      ===================================================================== */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          addToCart={addToCart}
          navigate={navigate}
        />
      )}

      {/* =====================================================================
          FOOTER
      ===================================================================== */}
      <Footer navigate={navigate} showNotification={showNotification} />
    </div>
  );
}

// ============================================================================
// HEADER, ANNOUNCEMENT BAR & MEGA MENU
// ============================================================================

function Header({
  heroConfig,
  navigate,
  activeMegaMenu,
  setActiveMegaMenu,
  searchOpen,
  setSearchOpen,
  searchQuery,
  setSearchQuery,
  searchResults,
  wishlistCount,
  cartCount,
  setCartDrawerOpen,
  mobileMenuOpen,
  setMobileMenuOpen,
  mobileSubmenu,
  setMobileSubmenu,
  currentUser
}) {
  const navItems = [
    { label: 'Home', action: () => navigate('home') },
    {
      label: 'Gold',
      hasMega: true,
      action: () => navigate('collection', { title: 'Gold Jewellery', material: 'Gold', category: 'All' })
    },
    {
      label: 'Diamond',
      hasMega: true,
      action: () => navigate('collection', { title: 'Diamond Jewellery', material: 'Diamond', category: 'All' })
    },
    {
      label: 'Bridal Collections',
      action: () => navigate('collection', { title: 'Bridal Couture', collectionName: 'Bridal Couture' })
    },
    {
      label: 'Jewellery',
      action: () => navigate('collection', { title: 'All Fine Jewellery', material: 'All', category: 'All' })
    },
    {
      label: 'Watches',
      action: () => navigate('collection', { title: 'Luxury Timepieces', category: 'Watches' })
    },
    { label: 'About Us', action: () => navigate('about') },
    { label: 'Contact', action: () => navigate('contact') }
  ];

  return (
    <header
      className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E6DFD3]"
      onMouseLeave={() => setActiveMegaMenu(null)}
    >
      {/* Top Announcement Bar */}
      <div className="bg-[#1C1917] text-[#FAF8F5] text-[10px] sm:text-[11px] tracking-[0.18em] uppercase py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <span className="hidden lg:inline text-[#C5A059] shrink-0 whitespace-nowrap">
            Lahore · Karachi · Islamabad
          </span>
          <p className="mx-auto text-center truncate">{heroConfig.announcement}</p>
          <button
            onClick={() => navigate('admin')}
            className="hidden lg:inline-flex items-center gap-1.5 text-[#C5A059] hover:text-white transition-colors shrink-0 whitespace-nowrap"
          >
            <LayoutDashboard className="w-3 h-3" />
            <span>Atelier Admin</span>
          </button>
        </div>
      </div>

      {/* Main Header Row: Search Left | Logo Center | Account, Wishlist, Bag Right */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: Mobile Drawer & Search */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-[#1C1917] hover:text-[#9A7B3E]"
              aria-label="Open Navigation Drawer"
            >
              <Menu className="w-6 h-6 stroke-[1.4]" />
            </button>

            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="flex items-center gap-2 p-2 text-[#1C1917] hover:text-[#9A7B3E] transition-colors"
              aria-label="Search Catalogue"
            >
              <Search className="w-5 h-5 stroke-[1.4]" />
              <span className="hidden md:inline text-xs tracking-[0.18em] uppercase text-[#57534E]">
                Search
              </span>
            </button>
          </div>

          {/* Center: ZAYVARAT Brand Identity */}
          <div className="flex-shrink-0 text-center">
            <button onClick={() => navigate('home')} className="group focus:outline-none">
              <span className="block font-serif-luxury text-2xl sm:text-3xl md:text-4xl tracking-[0.24em] font-semibold text-[#1C1917] group-hover:text-[#9A7B3E] transition-colors">
                {BRAND.name}
              </span>
              <span className="block text-[9px] sm:text-[10px] tracking-[0.34em] uppercase text-[#8C734B] mt-0.5">
                EST. {BRAND.established} · PAKISTAN
              </span>
            </button>
          </div>

          {/* Right: Account, Wishlist, Shopping Bag */}
          <div className="flex items-center justify-end gap-1 sm:gap-2.5 flex-1">
            <button
              onClick={() => navigate('account', { tab: 'profile' })}
              className="p-2.5 text-[#1C1917] hover:text-[#9A7B3E] transition-colors flex items-center gap-1.5"
              aria-label="Patron Account"
            >
              <User className="w-5 h-5 stroke-[1.4]" />
              {currentUser && (
                <span className="hidden xl:inline text-xs tracking-wider text-[#57534E]">
                  {currentUser.name.split(' ')[0]}
                </span>
              )}
            </button>

            <button
              onClick={() => navigate('account', { tab: 'wishlist' })}
              className="relative p-2.5 text-[#1C1917] hover:text-[#9A7B3E] transition-colors"
              aria-label="Saved Wishlist"
            >
              <Heart className="w-5 h-5 stroke-[1.4]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1 w-4 h-4 rounded-full bg-[#9A7B3E] text-white text-[10px] flex items-center justify-center font-medium">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setCartDrawerOpen(true)}
              className="relative p-2.5 text-[#1C1917] hover:text-[#9A7B3E] transition-colors"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.4]" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1 w-4 h-4 rounded-full bg-[#1C1917] text-white text-[10px] flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop Primary Navigation Row */}
        <nav className="hidden lg:flex items-center justify-center space-x-8 py-3.5 border-t border-[#EFEAE1]">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => {
                if (item.hasMega) setActiveMegaMenu(item.label);
                else setActiveMegaMenu(null);
              }}
            >
              <button
                onClick={item.action}
                className={`flex items-center gap-1 text-xs uppercase tracking-[0.18em] py-1 transition-colors ${
                  activeMegaMenu === item.label
                    ? 'text-[#9A7B3E] font-medium'
                    : 'text-[#292524] hover:text-[#9A7B3E]'
                }`}
              >
                <span>{item.label}</span>
                {item.hasMega && (
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      activeMegaMenu === item.label ? 'rotate-180 text-[#9A7B3E]' : ''
                    }`}
                  />
                )}
              </button>
            </div>
          ))}
        </nav>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#E6DFD3] bg-[#F5EFE6] py-5 px-4">
          <div className="max-w-3xl mx-auto">
            <div className="relative flex items-center border-b border-[#1C1917] pb-2">
              <Search className="w-5 h-5 text-[#78716C] mr-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by jewellery name, SKU, Gold, Diamond, Rings, Bangles, or Bridal..."
                className="w-full bg-transparent text-sm sm:text-base text-[#1C1917] placeholder-[#78716C] focus:outline-none"
                autoFocus
              />
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                className="p-1 text-[#57534E] hover:text-[#1C1917]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {searchQuery.trim() !== '' && (
              <div className="mt-4 bg-white border border-[#E6DFD3] p-4 max-h-80 overflow-y-auto shadow-lg">
                <p className="text-[11px] uppercase tracking-[0.15em] text-[#78716C] mb-3">
                  {searchResults.length} Matching Creations
                </p>
                {searchResults.length === 0 ? (
                  <p className="text-sm text-[#57534E] py-4 text-center">
                    No creations found matching "{searchQuery}". Try searching for "Solitaire", "22K", "Bangles", or "Bridal".
                  </p>
                ) : (
                  <div className="divide-y divide-[#F0EBE1]">
                    {searchResults.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                          navigate('product', { productId: item.id });
                        }}
                        className="w-full py-2.5 flex items-center gap-4 text-left hover:bg-[#FAF8F5] transition-colors px-2"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-12 h-14 object-cover bg-[#F5EFE6]"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#1C1917] truncate">{item.name}</p>
                          <p className="text-xs text-[#78716C]">
                            {item.material} · {item.categories.join(', ')} · {item.sku}
                          </p>
                        </div>
                        <span className="text-xs font-medium text-[#9A7B3E]">
                          {formatPKR(item.price)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Desktop Mega Menu (Gold & Diamond with Category Thumbnails) */}
      {activeMegaMenu && MEGA_MENU_CONFIG[activeMegaMenu] && (
        <div
          className="hidden lg:block absolute left-0 right-0 bg-[#FAF8F5] border-t border-b border-[#E6DFD3] shadow-2xl"
          onMouseEnter={() => setActiveMegaMenu(activeMegaMenu)}
          onMouseLeave={() => setActiveMegaMenu(null)}
        >
          <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-12 gap-8">
            <div className="col-span-8">
              <div className="flex items-center justify-between border-b border-[#E6DFD3] pb-3 mb-5">
                <h4 className="font-serif-luxury text-2xl text-[#1C1917]">
                  {activeMegaMenu} Jewellery by Category
                </h4>
                <button
                  onClick={() => {
                    const mat = activeMegaMenu;
                    setActiveMegaMenu(null);
                    navigate('collection', {
                      title: `All ${mat} Jewellery`,
                      material: mat,
                      category: 'All'
                    });
                  }}
                  className="text-xs uppercase tracking-[0.18em] text-[#9A7B3E] hover:text-[#1C1917]"
                >
                  View All {activeMegaMenu} →
                </button>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {MEGA_MENU_CONFIG[activeMegaMenu].categories
                  .filter((cat) => cat !== 'All')
                  .map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        const mat = activeMegaMenu;
                        setActiveMegaMenu(null);
                        navigate('collection', {
                          title: `${mat} ${cat}`,
                          material: mat,
                          category: cat
                        });
                      }}
                      className="group flex items-center gap-3 p-2 bg-white border border-[#EAE3D5] hover:border-[#C5A059] text-left transition-all"
                    >
                      <img
                        src={
                          MEGA_MENU_CONFIG[activeMegaMenu].thumbnails[cat] ||
                          MEGA_MENU_CONFIG[activeMegaMenu].featuredImage
                        }
                        alt={`${activeMegaMenu} ${cat}`}
                        className="w-12 h-14 object-cover bg-[#F5EFE6] shrink-0"
                      />
                      <div>
                        <span className="block text-xs font-medium text-[#1C1917] group-hover:text-[#9A7B3E]">
                          {cat}
                        </span>
                        <span className="block text-[10px] text-[#78716C] mt-0.5">
                          {activeMegaMenu}
                        </span>
                      </div>
                    </button>
                  ))}
              </div>
            </div>

            {/* Editorial Featured Highlight */}
            <div className="col-span-4 bg-[#F3ECE1] p-5 border border-[#E6DFD3] flex flex-col justify-between">
              <div>
                <div className="aspect-[16/9] overflow-hidden mb-4">
                  <img
                    src={MEGA_MENU_CONFIG[activeMegaMenu].featuredImage}
                    alt={MEGA_MENU_CONFIG[activeMegaMenu].featuredTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h5 className="font-serif-luxury text-xl text-[#1C1917]">
                  {MEGA_MENU_CONFIG[activeMegaMenu].featuredTitle}
                </h5>
                <p className="text-xs text-[#57534E] mt-1.5 leading-relaxed">
                  {MEGA_MENU_CONFIG[activeMegaMenu].featuredSubtitle}
                </p>
              </div>
              <button
                onClick={() => {
                  const mat = activeMegaMenu;
                  setActiveMegaMenu(null);
                  navigate('collection', { title: `${mat} Collection`, material: mat, category: 'All' });
                }}
                className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#9A7B3E] font-medium hover:text-[#1C1917]"
              >
                <span>Discover {activeMegaMenu}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-full max-w-sm bg-[#FAF8F5] h-full overflow-y-auto flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between px-6 py-5 border-b border-[#E6DFD3]">
                <div>
                  <span className="font-serif-luxury text-2xl tracking-[0.2em] font-semibold block">
                    {BRAND.name}
                  </span>
                  <span className="text-[9px] tracking-[0.28em] uppercase text-[#8C734B]">
                    EST. 1984 · PAKISTAN
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#1C1917]"
                  aria-label="Close Menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="divide-y divide-[#EFEAE1] px-6">
                {navItems.map((item) => (
                  <div key={item.label} className="py-3.5">
                    {item.hasMega ? (
                      <div>
                        <button
                          onClick={() =>
                            setMobileSubmenu(mobileSubmenu === item.label ? null : item.label)
                          }
                          className="w-full flex items-center justify-between text-sm uppercase tracking-[0.16em] text-[#1C1917] py-1"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              mobileSubmenu === item.label ? 'rotate-180 text-[#9A7B3E]' : ''
                            }`}
                          />
                        </button>
                        {mobileSubmenu === item.label && (
                          <div className="mt-3 pl-3 grid grid-cols-2 gap-2 border-l border-[#C5A059]">
                            {MEGA_MENU_CONFIG[item.label].categories.map((cat) => (
                              <button
                                key={cat}
                                onClick={() =>
                                  navigate('collection', {
                                    title: cat === 'All' ? `All ${item.label}` : `${item.label} ${cat}`,
                                    material: item.label,
                                    category: cat
                                  })
                                }
                                className="text-left text-xs text-[#57534E] py-1.5 hover:text-[#1C1917]"
                              >
                                {cat === 'All' ? `All ${item.label}` : cat}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        onClick={item.action}
                        className="w-full text-left text-sm uppercase tracking-[0.16em] text-[#1C1917] py-1"
                      >
                        {item.label}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-[#F3ECE1] border-t border-[#E6DFD3] space-y-2.5">
              <button
                onClick={() => navigate('account', { tab: 'profile' })}
                className="w-full py-3 bg-[#1C1917] text-white text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2"
              >
                <User className="w-4 h-4" />
                <span>{currentUser ? 'Patron Account' : 'Sign In / Register'}</span>
              </button>
              <button
                onClick={() => navigate('account', { tab: 'wishlist' })}
                className="w-full py-2.5 bg-white border border-[#D6CFC2] text-[#1C1917] text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4 text-[#9A7B3E]" />
                <span>Saved Wishlist ({wishlistCount})</span>
              </button>
              <button
                onClick={() => navigate('admin')}
                className="w-full py-2.5 border border-[#1C1917] text-[#1C1917] text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Atelier Admin</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

// ============================================================================
// HOMEPAGE (ALL 13 EDITORIAL SECTIONS IN EXACT ORDER)
// ============================================================================

function HomePage({
  heroConfig,
  setHeroConfig,
  products,
  shopCategories,
  collections,
  blogs,
  testimonials,
  navigate,
  wishlist,
  toggleWishlist,
  addToCart,
  setQuickViewProduct,
  showNotification
}) {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [videoFailed, setVideoFailed] = useState(false);
  const [heroFrameIndex, setHeroFrameIndex] = useState(0);
  const heroFileInputRef = React.useRef(null);

  useEffect(() => {
    setVideoFailed(false);
  }, [heroConfig.desktopUrl]);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroFrameIndex((prev) => (prev + 1) % BRIDAL_CAMPAIGN_SCENES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const handleHeroVideoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setVideoFailed(false);
    setHeroConfig((prev) => ({ ...prev, desktopUrl: objectUrl }));
    showNotification(`Playing "${file.name}" muted in the Hero Showcase.`);
  };

  const newArrivals = useMemo(() => products.filter((p) => p.isNew).slice(0, 4), [products]);
  const bestSellers = useMemo(() => products.filter((p) => p.isBestSeller).slice(0, 4), [products]);
  const signaturePieces = useMemo(
    () => products.filter((p) => p.isSignature).slice(0, 3),
    [products]
  );

  const instagramGallery = [
    { id: 'ig-1', image: PHOTOS.bridal1, caption: 'Maharani Gulbahar 22K Bridal Couture' },
    { id: 'ig-2', image: PHOTOS.catDiamond, caption: 'GIA Certified VVS-EF Solitaires' },
    { id: 'ig-3', image: PHOTOS.catBangles, caption: 'Hand-Engraved Zardozi 22K Karas' },
    { id: 'ig-4', image: PHOTOS.catEarrings, caption: 'Chandbali Cascade Diamond Drops' },
    { id: 'ig-5', image: PHOTOS.catWatches, caption: 'Aurelia 18K Solid Rose Gold Timepiece' },
    { id: 'ig-6', image: PHOTOS.bridal3, caption: 'Noor-e-Sahar Bridal Diamond Suite' }
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    showNotification('Thank you for accepting our invitation to the Zayvarat Private Circle.');
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* ===================================================================
          SECTION 1: CINEMATIC 5-SCENE BRIDAL FILM HERO
      =================================================================== */}
      <section className="relative h-[80vh] sm:h-[85vh] min-h-[560px] max-h-[860px] w-full overflow-hidden bg-[#1D0B0E] [perspective:1400px]">
        {!videoFailed && heroConfig.desktopUrl ? (
          <video
            key={heroConfig.desktopUrl}
            src={heroConfig.desktopUrl}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={heroConfig.posterUrl}
            onLoadedMetadata={(e) => {
              e.currentTarget.defaultMuted = true;
              e.currentTarget.muted = true;
              e.currentTarget.play().catch(() => {});
            }}
            onError={() => setVideoFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
          />
        ) : (
          <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#230C10]">
            {BRIDAL_CAMPAIGN_SCENES.map((scene, idx) => (
              <img
                key={scene.id}
                src={scene.image}
                alt={scene.label}
                style={{
                  transform: heroFrameIndex === idx ? scene.motion : 'scale(1)'
                }}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-[2600ms] ease-out ${
                  heroFrameIndex === idx ? 'opacity-85' : 'opacity-0'
                }`}
              />
            ))}
            {/* Warm Golden Light Sweep & Rich Burgundy Velvet Vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#2A0A10]/55 via-transparent to-[#C5A059]/20" />
            <div className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#F6D992]/25 to-transparent animate-gold-sweep" />
          </div>
        )}

        {/* Sophisticated Dark Burgundy-Charcoal Overlay for Crisp Typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#160B0D]/88 via-[#1A0E10]/52 to-[#14110F]/25" />

        {/* Discreet Direct Video Loader for Local .MP4 File */}
        <input
          ref={heroFileInputRef}
          type="file"
          accept="video/mp4,video/webm,video/*"
          onChange={handleHeroVideoUpload}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => heroFileInputRef.current?.click()}
          className="absolute bottom-5 left-5 z-20 inline-flex items-center gap-2 px-3.5 py-2 bg-[#160B0D]/80 hover:bg-[#160B0D] text-[#D8B979] border border-[#C5A059]/45 text-[10px] uppercase tracking-[0.18em] backdrop-blur-xs transition-colors"
          title="Load your downloaded gemini_generated_video_c9c5422a.mp4 file directly"
        >
          <Video className="w-3.5 h-3.5" />
          <span>Play Your Local Bridal .MP4 File</span>
        </button>

        <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center pb-10">
          <div className="max-w-2xl text-[#FAF8F5] animate-luxury-fade [transform:translateZ(35px)]">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#D8B979] mb-4">
              ZAYVARAT · EST. 1984 · PAKISTAN
            </p>
            <h1 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.12] tracking-tight drop-shadow-[0_10px_28px_rgba(0,0,0,0.55)]">
              {heroConfig.headline}
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg text-[#EAE5DC] font-light leading-relaxed max-w-xl">
              {heroConfig.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() =>
                  navigate('collection', {
                    title: 'All Fine Jewellery',
                    material: 'All',
                    category: 'All'
                  })
                }
                className="px-8 py-4 bg-[#C5A059] hover:bg-[#B08D47] text-[#1C1917] text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(197,160,89,0.35)]"
              >
                Discover the Collection
              </button>
              <button
                onClick={() =>
                  navigate('collection', {
                    title: 'Bridal Couture',
                    collectionName: 'Bridal Couture'
                  })
                }
                className="px-8 py-4 border border-[#FAF8F5]/80 hover:bg-[#FAF8F5] hover:text-[#1C1917] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:-translate-y-0.5"
              >
                Explore Bridal
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Assurance Ribbon with 3D Entrance */}
      <section className="bg-[#F3ECE1] border-b border-[#E6DFD3] py-5 px-4">
        <Reveal3D className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="flex items-center justify-center gap-2.5 text-xs tracking-[0.14em] uppercase text-[#44403C]">
            <ShieldCheck className="w-4 h-4 text-[#9A7B3E]" />
            <span>Certified 22K Hallmarked Gold & GIA Diamonds</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 text-xs tracking-[0.14em] uppercase text-[#44403C]">
            <Truck className="w-4 h-4 text-[#9A7B3E]" />
            <span>Insured Valet Delivery Across Pakistan</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 text-xs tracking-[0.14em] uppercase text-[#44403C]">
            <RotateCcw className="w-4 h-4 text-[#9A7B3E]" />
            <span>Transparent Weight & Lifetime Buyback</span>
          </div>
        </Reveal3D>
      </section>

      {/* ===================================================================
          SECTION 3: FEATURED COLLECTIONS (3D TILT & DEPTH REVEAL)
      =================================================================== */}
      <section className="bg-[#F4EFE6] py-22 border-b border-[#E6DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal3D className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#9A7B3E] mb-2">
                Curated Capsules
              </p>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl text-[#1C1917]">
                Featured Collections
              </h2>
            </div>
            <p className="text-sm text-[#57534E] max-w-md leading-relaxed">
              Six signature worlds uniting royal South Asian craftsmanship, hallmarked 22K gold, and GIA-certified diamonds.
            </p>
          </Reveal3D>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {collections.map((col, idx) => (
              <Reveal3D key={col.id} delay={idx * 90}>
                <Tilt3DCard maxTilt={6} className="shadow-md hover:shadow-2xl">
                  <div
                    onClick={() =>
                      navigate('collection', {
                        title: col.name,
                        collectionName: col.name
                      })
                    }
                    className="group relative aspect-[4/5] overflow-hidden bg-[#1C1917] cursor-pointer"
                  >
                    <LuxuryImage
                      src={col.image}
                      alt={col.name}
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/90 via-[#14110F]/25 to-transparent" />
                    <div className="absolute inset-0 p-7 flex flex-col justify-end text-[#FAF8F5] [transform:translateZ(24px)]">
                      <span className="text-[10px] uppercase tracking-[0.25em] text-[#D8B979] mb-1.5">
                        Zayvarat Capsule
                      </span>
                      <h3 className="font-serif-luxury text-3xl font-normal">{col.name}</h3>
                      <p className="text-xs text-[#E7E2D8]/90 mt-2 line-clamp-2 leading-relaxed">
                        {col.subtitle}
                      </p>
                      <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#D8B979]">
                        <span>Explore Collection</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 4: NEW ARRIVALS (3D PERSPECTIVE SHOWCASE)
      =================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-22">
        <Reveal3D className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#9A7B3E] mb-2">
              Fresh From The Atelier
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl text-[#1C1917]">
              New Arrivals
            </h2>
          </div>
          <button
            onClick={() => navigate('collection', { title: 'New Arrivals', sort: 'newest' })}
            className="px-6 py-2.5 border border-[#1C1917] text-xs uppercase tracking-[0.18em] text-[#1C1917] hover:bg-[#1C1917] hover:text-white transition-colors self-start sm:self-auto"
          >
            View All
          </button>
        </Reveal3D>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {newArrivals.map((product, idx) => (
            <Reveal3D key={product.id} delay={idx * 90}>
              <Tilt3DCard maxTilt={5}>
                <ProductCard
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={() => toggleWishlist(product.id)}
                  onAddToCart={() => addToCart(product)}
                  onQuickView={() => setQuickViewProduct(product)}
                  onSelect={() => navigate('product', { productId: product.id })}
                />
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      {/* ===================================================================
          SECTION 5: BEST SELLERS (3D PERSPECTIVE SHOWCASE)
      =================================================================== */}
      <section className="bg-[#F4EFE6]/65 py-22 border-t border-[#E6DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal3D className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#9A7B3E] mb-2">
                Most Coveted Creations
              </p>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl text-[#1C1917]">
                Best Sellers
              </h2>
            </div>
            <button
              onClick={() => navigate('collection', { title: 'All Fine Jewellery' })}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#1C1917] hover:text-[#9A7B3E] border-b border-[#1C1917] pb-1 self-start sm:self-auto"
            >
              <span>Shop All Jewellery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </Reveal3D>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {bestSellers.map((product, idx) => (
              <Reveal3D key={product.id} delay={idx * 90}>
                <Tilt3DCard maxTilt={5}>
                  <ProductCard
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={() => toggleWishlist(product.id)}
                    onAddToCart={() => addToCart(product)}
                    onQuickView={() => setQuickViewProduct(product)}
                    onSelect={() => navigate('product', { productId: product.id })}
                  />
                </Tilt3DCard>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 6: BRIDAL EDITORIAL (3D LAYERED PARALLAX)
      =================================================================== */}
      <section className="relative py-28 bg-[#1C1917] text-[#FAF8F5] overflow-hidden">
        <img
          src={PHOTOS.bridal2}
          alt="Zayvarat Bridal Couture Editorial"
          className="absolute inset-0 w-full h-full object-cover opacity-40 animate-bridal-motion"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14110F]/90 via-[#14110F]/70 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal3D direction="left" className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-[#D8B979] mb-3">
              The Bridal Salon
            </p>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-normal leading-tight">
              Made for Your Most Beautiful Moments
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#E7E2D8] font-light leading-relaxed">
              Every Zayvarat bridal suite is an heirloom in the making—individually balanced for grace, encrusted with uncut Polki, Burmese rubies, and GIA-certified diamonds to celebrate your nikah, baraat, and walima.
            </p>
            <button
              onClick={() =>
                navigate('collection', {
                  title: 'Bridal Couture',
                  collectionName: 'Bridal Couture'
                })
              }
              className="mt-8 px-8 py-4 bg-[#C5A059] hover:bg-[#B08D47] text-[#1C1917] text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(197,160,89,0.3)]"
            >
              Explore Bridal Collections
            </button>
          </Reveal3D>
        </div>
      </section>

      {/* ===================================================================
          SECTION 7: OUR HERITAGE (3D DUAL-PLANE REVEAL)
      =================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal3D direction="left" className="lg:col-span-6">
            <Tilt3DCard maxTilt={5}>
              <div className="aspect-[4/3] overflow-hidden border border-[#E6DFD3] shadow-lg">
                <LuxuryImage
                  src={PHOTOS.craftsmanship}
                  alt="A Legacy of Craftsmanship at Zayvarat"
                  className="w-full h-full object-cover"
                />
              </div>
            </Tilt3DCard>
          </Reveal3D>

          <Reveal3D direction="right" delay={120} className="lg:col-span-6 lg:pl-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#9A7B3E] mb-2">
              Our Heritage · Est. 1984
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl text-[#1C1917] leading-tight">
              A Legacy of Craftsmanship
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#44403C] leading-relaxed">
              Founded in Lahore in 1984, Zayvarat honours four decades of unbroken goldsmithing mastery. Our atelier unites time-honoured Pakistani filigree, Rawa granulation, and hand-set Kundan with modern gemological precision.
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#44403C] leading-relaxed">
              Each creation is conceived to transcend passing trends—crafted with certified 916 hallmarked gold and VVS-EF diamonds so that every piece becomes a treasured family heirloom.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-[#E6DFD3]">
              <div>
                <p className="font-serif-luxury text-3xl text-[#9A7B3E]">916</p>
                <p className="text-[11px] uppercase tracking-wider text-[#57534E] mt-1">
                  Hallmarked 22K Gold
                </p>
              </div>
              <div>
                <p className="font-serif-luxury text-3xl text-[#9A7B3E]">GIA</p>
                <p className="text-[11px] uppercase tracking-wider text-[#57534E] mt-1">
                  VVS-EF Solitaires
                </p>
              </div>
              <div>
                <p className="font-serif-luxury text-3xl text-[#9A7B3E]">1984</p>
                <p className="text-[11px] uppercase tracking-wider text-[#57534E] mt-1">
                  Lahore Atelier
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate('about')}
              className="mt-8 px-7 py-3.5 border border-[#1C1917] text-xs uppercase tracking-[0.2em] text-[#1C1917] hover:bg-[#1C1917] hover:text-white transition-colors"
            >
              Read Our Story
            </button>
          </Reveal3D>
        </div>
      </section>

      {/* ===================================================================
          SECTION 8: SIGNATURE COLLECTION (3D VAULT CARDS)
      =================================================================== */}
      <section className="bg-[#181512] text-[#FAF8F5] py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal3D className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.28em] text-[#D8B979] mb-2">
              Haute Joaillerie Vault
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal">
              The Signature Collection
            </h2>
            <p className="text-xs sm:text-sm text-[#A8A29E] mt-3">
              Masterworks signed by our senior karigars, featuring rare museum-grade gemstones and solid 18K–22K gold.
            </p>
          </Reveal3D>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {signaturePieces.map((item, idx) => (
              <Reveal3D key={item.id} delay={idx * 110}>
                <Tilt3DCard maxTilt={6} className="h-full">
                  <div className="bg-[#221E1A] border border-[#38312A] hover:border-[#C5A059] transition-colors p-5 flex flex-col justify-between group h-full shadow-xl">
                    <div>
                      <div
                        onClick={() => navigate('product', { productId: item.id })}
                        className="aspect-[4/5] overflow-hidden mb-5 cursor-pointer"
                      >
                        <LuxuryImage
                          src={item.images[0]}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#D8B979]">
                        {item.material} · {item.sku}
                      </p>
                      <h3
                        onClick={() => navigate('product', { productId: item.id })}
                        className="font-serif-luxury text-2xl text-[#FAF8F5] hover:text-[#D8B979] cursor-pointer mt-1"
                      >
                        {item.name}
                      </h3>
                      <p className="text-sm text-[#D6D3D1] mt-2">{formatPKR(item.price)}</p>
                    </div>
                    <button
                      onClick={() => navigate('product', { productId: item.id })}
                      className="mt-5 w-full py-3 border border-[#C5A059]/60 text-[#D8B979] hover:bg-[#C5A059] hover:text-[#1C1917] text-xs uppercase tracking-[0.18em] transition-colors"
                    >
                      Inspect Masterwork
                    </button>
                  </div>
                </Tilt3DCard>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 10: INSTAGRAM GALLERY (3D TILE INTERACTION)
      =================================================================== */}
      <section className="bg-[#F4EFE6] py-20 border-t border-[#E6DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal3D className="text-center max-w-xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.28em] text-[#9A7B3E] mb-2">
              @zayvarat.official
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#1C1917]">
              Moments in Zayvarat
            </h2>
          </Reveal3D>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {instagramGallery.map((post, idx) => (
              <Reveal3D key={post.id} delay={idx * 65}>
                <Tilt3DCard maxTilt={8}>
                  <div
                    onClick={() => showNotification('Previewing @zayvarat.official bridal lookbook.')}
                    className="group relative aspect-square overflow-hidden bg-[#1C1917] cursor-pointer"
                  >
                    <LuxuryImage
                      src={post.image}
                      alt={post.caption}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-[#1C1917]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col items-center justify-center text-center text-white">
                      <Camera className="w-5 h-5 text-[#D8B979] mb-2" />
                      <p className="text-[11px] leading-snug line-clamp-3">{post.caption}</p>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal3D>
            ))}
          </div>

          <div className="text-center mt-9">
            <button
              onClick={() => showNotification('Opening @zayvarat.official Instagram profile.')}
              className="inline-flex items-center gap-2.5 px-7 py-3 bg-white border border-[#1C1917] text-xs uppercase tracking-[0.2em] text-[#1C1917] hover:bg-[#1C1917] hover:text-white transition-colors"
            >
              <Camera className="w-4 h-4" />
              <span>Follow @zayvarat.official</span>
            </button>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 11: CUSTOMER TESTIMONIALS (3D FLOATING QUOTE CARD)
      =================================================================== */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-22 text-center">
        <Reveal3D>
          <p className="text-xs uppercase tracking-[0.28em] text-[#9A7B3E] mb-2">
            Patron Reflections (Sample Showcase Content)
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#1C1917] mb-10">
            Words from Our Collectors
          </h2>

          <Tilt3DCard maxTilt={4}>
            <div className="bg-white border border-[#E6DFD3] p-8 sm:p-12 shadow-sm">
              <div className="flex justify-center gap-1 text-[#C5A059] mb-5">
                {Array.from({ length: testimonials[testimonialIndex]?.rating || 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C5A059]" />
                ))}
              </div>

              <blockquote className="font-serif-luxury italic text-xl sm:text-2xl md:text-3xl text-[#1C1917] leading-relaxed">
                “{testimonials[testimonialIndex]?.quote}”
              </blockquote>

              <div className="mt-7">
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#1C1917]">
                  {testimonials[testimonialIndex]?.name}
                </p>
                <p className="text-xs text-[#78716C] mt-1">
                  {testimonials[testimonialIndex]?.location} —{' '}
                  <span className="text-[#9A7B3E]">{testimonials[testimonialIndex]?.piece}</span>
                </p>
              </div>

              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  onClick={() =>
                    setTestimonialIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
                  }
                  className="p-2.5 border border-[#D6CFC2] hover:border-[#1C1917]"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setTestimonialIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
                  }
                  className="p-2.5 border border-[#D6CFC2] hover:border-[#1C1917]"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Tilt3DCard>
        </Reveal3D>
      </section>

      {/* ===================================================================
          SECTION 12: NEWSLETTER (3D DEPTH ENTRANCE)
      =================================================================== */}
      <section className="bg-[#F3ECE1] py-20 px-4 border-t border-[#E6DFD3]">
        <Reveal3D className="max-w-2xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#9A7B3E] mb-2">
            Private Dispatches
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#1C1917]">
            An Invitation to Timeless Elegance
          </h2>
          <p className="text-sm text-[#57534E] mt-3 leading-relaxed">
            Receive collection previews, exclusive updates and inspiration.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3.5 bg-white border border-[#D6CFC2] text-sm text-[#1C1917] focus:outline-none focus:border-[#9A7B3E]"
            />
            <button
              type="submit"
              className="px-7 py-3.5 bg-[#1C1917] hover:bg-[#9A7B3E] text-white text-xs uppercase tracking-[0.2em] transition-colors"
            >
              Join Circle
            </button>
          </form>
        </Reveal3D>
      </section>
    </div>
  );
}

// ============================================================================
// PRODUCT CARD COMPONENT
// ============================================================================

function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onSelect,
  layout = 'grid'
}) {
  if (layout === 'list') {
    return (
      <div className="bg-white border border-[#E6DFD3] p-5 flex flex-col sm:flex-row gap-6 hover:border-[#C5A059] transition-all">
        <div
          onClick={onSelect}
          className="relative w-full sm:w-56 aspect-[4/5] bg-[#F5EFE6] overflow-hidden cursor-pointer shrink-0"
        >
          <LuxuryImage src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          {product.badge && (
            <span className="absolute top-3 left-3 bg-[#1C1917] text-[#FAF8F5] text-[10px] uppercase tracking-[0.18em] px-2.5 py-1">
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#9A7B3E]">
                  {product.material} · {product.categories.join(', ')}
                </p>
                <h3
                  onClick={onSelect}
                  className="font-serif-luxury text-2xl text-[#1C1917] hover:text-[#9A7B3E] cursor-pointer mt-1"
                >
                  {product.name}
                </h3>
              </div>
              <button
                onClick={onToggleWishlist}
                className="p-2 text-[#57534E] hover:text-[#9A7B3E]"
                aria-label="Toggle Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#9A7B3E] text-[#9A7B3E]' : ''}`} />
              </button>
            </div>
            <p className="text-lg font-medium text-[#1C1917] mt-2">{formatPKR(product.price)}</p>
            <p className="text-xs sm:text-sm text-[#57534E] mt-2.5 leading-relaxed line-clamp-2">
              {product.description}
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-[#EFEAE1] flex flex-wrap items-center gap-3">
            <button
              onClick={onAddToCart}
              disabled={!product.isAvailable || product.stock <= 0}
              className="px-6 py-2.5 bg-[#1C1917] hover:bg-[#9A7B3E] disabled:bg-[#A8A29E] text-white text-xs uppercase tracking-[0.18em] transition-colors"
            >
              {product.isAvailable && product.stock > 0 ? 'Add to Bag' : 'Sold Out'}
            </button>
            <button
              onClick={onQuickView}
              className="px-4 py-2.5 border border-[#D6CFC2] hover:border-[#1C1917] text-xs uppercase tracking-[0.16em]"
            >
              Quick View
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="group bg-white border border-[#EAE3D5] hover:border-[#C5A059] transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="relative aspect-[4/5] overflow-hidden bg-[#F5EFE6]">
          <LuxuryImage
            src={product.images[0]}
            alt={product.name}
            onClick={onSelect}
            className="w-full h-full object-cover cursor-pointer transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.badge && (
              <span className="bg-[#1C1917] text-[#FAF8F5] text-[10px] uppercase tracking-[0.18em] px-2.5 py-1">
                {product.badge}
              </span>
            )}
            {(!product.isAvailable || product.stock <= 0) && (
              <span className="bg-[#7F1D1D] text-white text-[10px] uppercase tracking-[0.18em] px-2.5 py-1">
                Sold Out
              </span>
            )}
          </div>

          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleWishlist();
              }}
              className="w-9 h-9 bg-white/95 hover:bg-white shadow-xs flex items-center justify-center text-[#1C1917] hover:text-[#9A7B3E]"
              aria-label="Wishlist"
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#9A7B3E] text-[#9A7B3E]' : ''}`} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuickView();
              }}
              className="w-9 h-9 bg-white/95 hover:bg-white shadow-xs flex items-center justify-center text-[#1C1917] hover:text-[#9A7B3E]"
              aria-label="Quick View"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart();
              }}
              disabled={!product.isAvailable || product.stock <= 0}
              className="w-full py-3 bg-[#1C1917]/95 hover:bg-[#9A7B3E] disabled:bg-[#78716C] text-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
            >
              {product.isAvailable && product.stock > 0 ? 'Add to Shopping Bag' : 'Out of Stock'}
            </button>
          </div>
        </div>

        <div className="p-4 text-center">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B3E]">
            {product.material} · {product.categories[0]}
          </p>
          <h3
            onClick={onSelect}
            className="font-serif-luxury text-lg sm:text-xl text-[#1C1917] hover:text-[#9A7B3E] cursor-pointer mt-1.5 line-clamp-2 leading-snug"
          >
            {product.name}
          </h3>
          <p className="text-sm font-medium text-[#292524] mt-2">{formatPKR(product.price)}</p>
        </div>
      </div>

      <div className="px-4 pb-4 sm:hidden">
        <button
          onClick={onAddToCart}
          disabled={!product.isAvailable || product.stock <= 0}
          className="w-full py-2.5 border border-[#1C1917] text-[#1C1917] text-[11px] uppercase tracking-[0.18em]"
        >
          Add to Bag
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// PRODUCT CATALOGUE PAGE (SIMULTANEOUS MATERIAL + CATEGORY FILTERING)
// ============================================================================

function ProductListingPage({
  params,
  products,
  collections,
  navigate,
  wishlist,
  toggleWishlist,
  addToCart,
  setQuickViewProduct
}) {
  const [selectedMaterial, setSelectedMaterial] = useState(params.material || 'All');
  const [selectedCategory, setSelectedCategory] = useState(params.category || 'All');
  const [selectedCollection, setSelectedCollection] = useState(params.collectionName || 'All');
  const [selectedProductType, setSelectedProductType] = useState('All');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [maxPrice, setMaxPrice] = useState(2500000);
  const [sortBy, setSortBy] = useState(params.sort || 'featured');
  const [layout, setLayout] = useState('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedMaterial(params.material || 'All');
    setSelectedCategory(params.category || 'All');
    setSelectedCollection(params.collectionName || 'All');
    setSelectedProductType('All');
    if (params.sort) setSortBy(params.sort);
  }, [params]);

  const productTypesList = useMemo(() => {
    const types = new Set(products.map((p) => p.productType).filter(Boolean));
    return ['All', ...Array.from(types)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedMaterial !== 'All' && p.material !== selectedMaterial) return false;
        if (selectedCategory !== 'All' && !p.categories.includes(selectedCategory)) return false;
        if (selectedCollection !== 'All' && p.collection !== selectedCollection) return false;
        if (selectedProductType !== 'All' && p.productType !== selectedProductType) return false;
        if (onlyAvailable && (!p.isAvailable || p.stock <= 0)) return false;
        if (p.price > maxPrice) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      });
  }, [
    products,
    selectedMaterial,
    selectedCategory,
    selectedCollection,
    selectedProductType,
    onlyAvailable,
    maxPrice,
    sortBy
  ]);

  const resetFilters = () => {
    setSelectedMaterial('All');
    setSelectedCategory('All');
    setSelectedCollection('All');
    setSelectedProductType('All');
    setOnlyAvailable(false);
    setMaxPrice(2500000);
  };

  const activeHeadline = useMemo(() => {
    if (selectedMaterial !== 'All' && selectedCategory !== 'All') {
      return `${selectedMaterial} ${selectedCategory}`;
    }
    if (selectedMaterial !== 'All') return `${selectedMaterial} Jewellery`;
    if (selectedCategory !== 'All') return selectedCategory;
    if (selectedCollection !== 'All') return selectedCollection;
    return params.title || 'All Fine Jewellery';
  }, [selectedMaterial, selectedCategory, selectedCollection, params.title]);

  const FilterPanel = () => (
    <div className="space-y-7">
      <div className="flex items-center justify-between border-b border-[#E6DFD3] pb-3">
        <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#1C1917]">
          Refine Catalogue
        </span>
        <button onClick={resetFilters} className="text-xs text-[#9A7B3E] hover:underline">
          Reset All
        </button>
      </div>

      {/* Material Filter */}
      <div>
        <h4 className="font-serif-luxury text-lg text-[#1C1917] mb-2.5">Jewellery Material</h4>
        <div className="flex flex-wrap gap-2">
          {ALL_MATERIALS.map((mat) => (
            <button
              key={mat}
              onClick={() => setSelectedMaterial(mat)}
              className={`px-4 py-2 text-xs border transition-colors ${
                selectedMaterial === mat
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white text-[#44403C] border-[#D6CFC2] hover:border-[#1C1917]'
              }`}
            >
              {mat}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="font-serif-luxury text-lg text-[#1C1917] mb-2.5">Category</h4>
        <div className="space-y-2">
          {ALL_CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 text-sm text-[#44403C] cursor-pointer">
              <input
                type="radio"
                name="catalogueCategory"
                checked={selectedCategory === cat}
                onChange={() => setSelectedCategory(cat)}
                className="accent-[#9A7B3E]"
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Ceiling Filter */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-serif-luxury text-lg text-[#1C1917]">Price Ceiling</h4>
          <span className="text-xs font-medium text-[#9A7B3E]">{formatPKR(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={75000}
          max={2500000}
          step={25000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#9A7B3E]"
        />
      </div>

      {/* Collection Filter */}
      <div>
        <h4 className="font-serif-luxury text-lg text-[#1C1917] mb-2.5">Collection</h4>
        <select
          value={selectedCollection}
          onChange={(e) => setSelectedCollection(e.target.value)}
          className="w-full p-2.5 bg-white border border-[#D6CFC2] text-sm text-[#1C1917] focus:outline-none focus:border-[#9A7B3E]"
        >
          <option value="All">All Collections</option>
          {collections.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Product Type Filter */}
      <div>
        <h4 className="font-serif-luxury text-lg text-[#1C1917] mb-2.5">Product Type</h4>
        <select
          value={selectedProductType}
          onChange={(e) => setSelectedProductType(e.target.value)}
          className="w-full p-2.5 bg-white border border-[#D6CFC2] text-sm text-[#1C1917] focus:outline-none focus:border-[#9A7B3E]"
        >
          {productTypesList.map((pt) => (
            <option key={pt} value={pt}>
              {pt}
            </option>
          ))}
        </select>
      </div>

      {/* Availability Toggle */}
      <div className="pt-2 border-t border-[#E6DFD3]">
        <label className="flex items-center gap-2.5 text-sm text-[#1C1917] cursor-pointer">
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => setOnlyAvailable(e.target.checked)}
            className="accent-[#9A7B3E] w-4 h-4"
          />
          <span>In Stock & Ready to Dispatch</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="pb-24">
      <div className="bg-[#F3ECE1] border-b border-[#E6DFD3] py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#78716C] mb-4">
            <button onClick={() => navigate('home')} className="hover:text-[#1C1917]">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#9A7B3E]">{activeHeadline}</span>
          </nav>

          <h1 className="font-serif-luxury text-4xl sm:text-5xl text-[#1C1917]">{activeHeadline}</h1>
          <p className="text-sm text-[#57534E] mt-3 max-w-2xl leading-relaxed">
            Hallmarked 22K gold and GIA-certified VVS diamond creations handcrafted in Pakistan. Combine material and category filters below to refine your selection.
          </p>

          {/* Quick Pill Strip for Simultaneous Material + Category Exploration */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {ALL_MATERIALS.map((mat) => (
              <button
                key={mat}
                onClick={() => setSelectedMaterial(mat)}
                className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] border ${
                  selectedMaterial === mat
                    ? 'bg-[#1C1917] text-white border-[#1C1917]'
                    : 'bg-white/80 text-[#44403C] border-[#D6CFC2] hover:border-[#1C1917]'
                }`}
              >
                Material: {mat}
              </button>
            ))}
            <span className="text-[#C5A059] mx-1">|</span>
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] border ${
                  selectedCategory === cat
                    ? 'bg-[#9A7B3E] text-white border-[#9A7B3E]'
                    : 'bg-white/80 text-[#44403C] border-[#D6CFC2] hover:border-[#9A7B3E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E6DFD3]">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#1C1917] text-xs uppercase tracking-[0.16em]"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
            <p className="text-xs uppercase tracking-[0.16em] text-[#57534E]">
              Displaying <span className="font-semibold text-[#1C1917]">{filteredProducts.length}</span> Creations
            </p>
          </div>

          <div className="flex items-center gap-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3.5 py-2 bg-white border border-[#D6CFC2] text-xs uppercase tracking-wider text-[#1C1917]"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            <div className="hidden sm:flex items-center border border-[#D6CFC2] bg-white">
              <button
                onClick={() => setLayout('grid')}
                className={`p-2 ${layout === 'grid' ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'}`}
                aria-label="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setLayout('list')}
                className={`p-2 ${layout === 'list' ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'}`}
                aria-label="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Catalogue Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <aside className="hidden lg:block lg:col-span-3">
            <FilterPanel />
          </aside>

          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-[#E6DFD3] p-14 text-center">
                <p className="font-serif-luxury text-2xl text-[#1C1917]">
                  No creations match your current combination of filters.
                </p>
                <p className="text-sm text-[#57534E] mt-2">
                  Reset filters to view all Gold and Diamond creations across our categories.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-6 px-6 py-3 bg-[#1C1917] text-white text-xs uppercase tracking-[0.18em]"
                >
                  Reset Filters
                </button>
              </div>
            ) : layout === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={() => toggleWishlist(product.id)}
                    onAddToCart={() => addToCart(product)}
                    onQuickView={() => setQuickViewProduct(product)}
                    onSelect={() => navigate('product', { productId: product.id })}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    layout="list"
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={() => toggleWishlist(product.id)}
                    onAddToCart={() => addToCart(product)}
                    onQuickView={() => setQuickViewProduct(product)}
                    onSelect={() => navigate('product', { productId: product.id })}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileFiltersOpen(false)} />
          <div className="relative w-full max-w-xs bg-[#FAF8F5] h-full overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <span className="font-serif-luxury text-2xl">Filters</span>
              <button onClick={() => setMobileFiltersOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <FilterPanel />
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-8 w-full py-3.5 bg-[#1C1917] text-white text-xs uppercase tracking-[0.18em]"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// PRODUCT DETAIL PAGE (GALLERY, ZOOM, CARE, RECOMMENDATIONS & RECENTLY VIEWED)
// ============================================================================

function ProductDetailPage({
  productId,
  products,
  recentlyViewedIds,
  navigate,
  wishlist,
  toggleWishlist,
  addToCart,
  setQuickViewProduct
}) {
  const product = products.find((p) => p.id === productId) || products[0];
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [activeAccordion, setActiveAccordion] = useState('specs');

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedSize(product.sizes[0] || 'Standard');
    setQuantity(1);
    setZoomed(false);
  }, [product]);

  const relatedProducts = useMemo(() => {
    return products
      .filter(
        (p) =>
          p.id !== product.id &&
          (p.material === product.material ||
            p.categories.some((c) => product.categories.includes(c)))
      )
      .slice(0, 4);
  }, [products, product]);

  const recentlyViewedProducts = useMemo(() => {
    return recentlyViewedIds
      .filter((id) => id !== product.id)
      .map((id) => products.find((p) => p.id === id))
      .filter(Boolean)
      .slice(0, 4);
  }, [recentlyViewedIds, products, product.id]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
      <nav className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#78716C] mb-8">
        <button onClick={() => navigate('home')} className="hover:text-[#1C1917]">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button
          onClick={() =>
            navigate('collection', {
              title: `${product.material} Jewellery`,
              material: product.material,
              category: 'All'
            })
          }
          className="hover:text-[#1C1917]"
        >
          {product.material}
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#9A7B3E]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Multi-View Gallery with Zoom */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:w-24 shrink-0">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIdx(idx)}
                className={`w-20 h-24 sm:w-24 sm:h-28 border overflow-hidden shrink-0 transition-all ${
                  selectedImageIdx === idx
                    ? 'border-[#9A7B3E] ring-1 ring-[#9A7B3E]'
                    : 'border-[#E6DFD3] opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          <div
            onMouseEnter={() => setZoomed(true)}
            onMouseLeave={() => setZoomed(false)}
            onMouseMove={handleMouseMove}
            onClick={() => setZoomed(!zoomed)}
            className="relative flex-1 aspect-[4/5] bg-[#F5EFE6] border border-[#E6DFD3] overflow-hidden cursor-zoom-in"
          >
            <img
              src={product.images[selectedImageIdx] || product.images[0]}
              alt={product.name}
              style={
                zoomed
                  ? { transform: 'scale(1.85)', transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%` }
                  : { transform: 'scale(1)' }
              }
              className="w-full h-full object-cover transition-transform duration-200 ease-out"
            />
            <span className="absolute bottom-4 right-4 bg-white/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#44403C] pointer-events-none">
              {zoomed ? 'Move to Inspect Craftsmanship' : 'Hover or Tap to Zoom'}
            </span>
          </div>
        </div>

        {/* Right: Product Specifications & Purchase Controls */}
        <div className="lg:col-span-5">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#9A7B3E]">
            <span>
              {product.material} · {product.categories.join(' / ')}
            </span>
            <span>SKU: {product.sku}</span>
          </div>

          <h1 className="font-serif-luxury text-3xl sm:text-4xl text-[#1C1917] mt-2 leading-tight">
            {product.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-4">
            <p className="text-2xl font-medium text-[#1C1917]">{formatPKR(product.price)}</p>
            <span className="text-xs text-[#78716C]">Hallmarked & Certified</span>
          </div>

          <p className="mt-5 text-sm text-[#44403C] leading-relaxed">{product.description}</p>

          <div className="mt-6 grid grid-cols-2 gap-3 p-4 bg-[#F4EFE6] border border-[#E6DFD3] text-xs">
            <div>
              <span className="text-[#78716C] block">Metal Purity</span>
              <span className="font-medium text-[#1C1917] mt-0.5 block">{product.metalType}</span>
            </div>
            <div>
              <span className="text-[#78716C] block">Gemstone Details</span>
              <span className="font-medium text-[#1C1917] mt-0.5 block">{product.stoneType}</span>
            </div>
            <div>
              <span className="text-[#78716C] block">Approximate Weight</span>
              <span className="font-medium text-[#1C1917] mt-0.5 block">{product.weight}</span>
            </div>
            <div>
              <span className="text-[#78716C] block">Availability</span>
              <span className="font-medium text-[#15803D] mt-0.5 block">
                {product.isAvailable && product.stock > 0
                  ? `In Atelier Stock (${product.stock} available)`
                  : 'Made to Order'}
              </span>
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-xs uppercase tracking-[0.18em] font-medium text-[#1C1917] mb-2">
              Select Size / Specification
            </label>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`px-4 py-2.5 text-xs border transition-colors ${
                    selectedSize === sz
                      ? 'bg-[#1C1917] text-white border-[#1C1917]'
                      : 'bg-white text-[#1C1917] border-[#D6CFC2] hover:border-[#1C1917]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <div className="flex items-center border border-[#D6CFC2] bg-white w-32 justify-between px-3 py-3">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="text-[#57534E] hover:text-[#1C1917]"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock || 5, q + 1))}
                className="text-[#57534E] hover:text-[#1C1917]"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => addToCart(product, quantity, selectedSize)}
              disabled={!product.isAvailable || product.stock <= 0}
              className="flex-1 py-4 px-6 bg-[#1C1917] hover:bg-[#9A7B3E] disabled:bg-[#A8A29E] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors"
            >
              Add to Shopping Bag
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className="p-4 border border-[#D6CFC2] bg-white hover:border-[#9A7B3E] flex items-center justify-center"
              aria-label="Add to Wishlist"
            >
              <Heart
                className={`w-5 h-5 ${
                  wishlist.includes(product.id) ? 'fill-[#9A7B3E] text-[#9A7B3E]' : 'text-[#1C1917]'
                }`}
              />
            </button>
          </div>

          {/* Accordions: Specs, Delivery, Returns, Jewellery Care */}
          <div className="mt-9 border-t border-[#E6DFD3] divide-y divide-[#E6DFD3]">
            <div className="py-4">
              <button
                onClick={() => setActiveAccordion(activeAccordion === 'specs' ? '' : 'specs')}
                className="w-full flex items-center justify-between text-xs uppercase tracking-[0.18em] font-semibold text-[#1C1917]"
              >
                <span>Product Specifications</span>
                <ChevronDown className={`w-4 h-4 ${activeAccordion === 'specs' ? 'rotate-180' : ''}`} />
              </button>
              {activeAccordion === 'specs' && (
                <div className="mt-3 space-y-2 text-xs text-[#57534E]">
                  {Object.entries(product.specs || {}).map(([key, val]) => (
                    <div key={key} className="flex justify-between py-1 border-b border-[#F3ECE1]">
                      <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="font-medium text-[#1C1917]">{val}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="py-4">
              <button
                onClick={() => setActiveAccordion(activeAccordion === 'care' ? '' : 'care')}
                className="w-full flex items-center justify-between text-xs uppercase tracking-[0.18em] font-semibold text-[#1C1917]"
              >
                <span>Jewellery Care & Preservation</span>
                <ChevronDown className={`w-4 h-4 ${activeAccordion === 'care' ? 'rotate-180' : ''}`} />
              </button>
              {activeAccordion === 'care' && (
                <p className="mt-3 text-xs text-[#57534E] leading-relaxed">
                  Store in your Zayvarat velvet presentation box away from direct sunlight and moisture. Apply perfumes before wearing jewellery, and wipe gently with a dry lint-free cloth after each occasion. Complimentary annual ultrasonic and prong inspection is available at our Lahore, Karachi, and Islamabad salons.
                </p>
              )}
            </div>

            <div className="py-4">
              <button
                onClick={() => setActiveAccordion(activeAccordion === 'delivery' ? '' : 'delivery')}
                className="w-full flex items-center justify-between text-xs uppercase tracking-[0.18em] font-semibold text-[#1C1917]"
              >
                <span>Insured Delivery & Returns</span>
                <ChevronDown className={`w-4 h-4 ${activeAccordion === 'delivery' ? 'rotate-180' : ''}`} />
              </button>
              {activeAccordion === 'delivery' && (
                <p className="mt-3 text-xs text-[#57534E] leading-relaxed">
                  Complimentary insured armoured delivery across Pakistan on orders above PKR 150,000. Unworn creations with intact seals and certificates qualify for 7-day exchange and our lifetime gold & diamond buyback guarantee.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* You May Also Like / Related Creations */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 pt-16 border-t border-[#E6DFD3]">
          <p className="text-xs uppercase tracking-[0.26em] text-[#9A7B3E] mb-1">Curated Pairings</p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#1C1917] mb-10">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isWishlisted={wishlist.includes(item.id)}
                onToggleWishlist={() => toggleWishlist(item.id)}
                onAddToCart={() => addToCart(item)}
                onQuickView={() => setQuickViewProduct(item)}
                onSelect={() => navigate('product', { productId: item.id })}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Creations */}
      {recentlyViewedProducts.length > 0 && (
        <section className="mt-20 pt-14 border-t border-[#E6DFD3]">
          <h2 className="font-serif-luxury text-2xl sm:text-3xl text-[#1C1917] mb-8">
            Recently Viewed Creations
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {recentlyViewedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                isWishlisted={wishlist.includes(item.id)}
                onToggleWishlist={() => toggleWishlist(item.id)}
                onAddToCart={() => addToCart(item)}
                onQuickView={() => setQuickViewProduct(item)}
                onSelect={() => navigate('product', { productId: item.id })}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ============================================================================
// SLIDE-OUT SHOPPING BAG DRAWER
// ============================================================================

function CartDrawer({
  open,
  onClose,
  cartItemsDetailed,
  cartSubtotal,
  discountAmount,
  shippingCost,
  cartTotal,
  appliedCoupon,
  couponInput,
  setCouponInput,
  couponFeedback,
  handleApplyCoupon,
  removeCoupon,
  updateCartQuantity,
  removeFromCart,
  navigate
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-full max-w-md bg-[#FAF8F5] h-full flex flex-col justify-between shadow-2xl">
        <div className="px-6 py-5 border-b border-[#E6DFD3] flex items-center justify-between bg-white">
          <div>
            <h2 className="font-serif-luxury text-2xl text-[#1C1917]">Shopping Bag</h2>
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#78716C]">
              {cartItemsDetailed.reduce((acc, i) => acc + i.quantity, 0)} Creations Selected
            </p>
          </div>
          <button onClick={onClose} className="p-2 text-[#1C1917]" aria-label="Close Bag">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {cartItemsDetailed.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-10 h-10 text-[#A8A29E] mx-auto mb-3 stroke-[1.2]" />
              <p className="font-serif-luxury text-2xl text-[#1C1917]">Your bag is empty</p>
              <button
                onClick={() => {
                  onClose();
                  navigate('collection', { title: 'All Fine Jewellery' });
                }}
                className="mt-6 px-6 py-3 bg-[#1C1917] text-white text-xs uppercase tracking-[0.18em]"
              >
                Discover Jewellery
              </button>
            </div>
          ) : (
            cartItemsDetailed.map(({ product, quantity, selectedSize, lineTotal }) => (
              <div
                key={`${product.id}-${selectedSize}`}
                className="bg-white border border-[#E6DFD3] p-4 flex gap-4"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-20 h-24 object-cover bg-[#F5EFE6] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-serif-luxury text-lg text-[#1C1917] leading-snug">
                      {product.name}
                    </h4>
                    <button
                      onClick={() => removeFromCart(product.id, selectedSize)}
                      className="text-[#A8A29E] hover:text-[#991B1B]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[11px] text-[#78716C] mt-0.5">Size: {selectedSize}</p>
                  <p className="text-xs font-medium text-[#9A7B3E] mt-1">{formatPKR(lineTotal)}</p>

                  <div className="mt-3 inline-flex items-center border border-[#E6DFD3]">
                    <button
                      onClick={() => updateCartQuantity(product.id, selectedSize, -1)}
                      className="px-2.5 py-1 text-[#57534E] hover:text-[#1C1917]"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-3 text-xs font-medium">{quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(product.id, selectedSize, 1)}
                      className="px-2.5 py-1 text-[#57534E] hover:text-[#1C1917]"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItemsDetailed.length > 0 && (
          <div className="p-6 bg-white border-t border-[#E6DFD3] space-y-4">
            <div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-[#F4EFE6] px-3 py-2 border border-[#C5A059] text-xs">
                  <span>
                    Code <strong>{appliedCoupon.code}</strong> applied
                  </span>
                  <button onClick={removeCoupon} className="text-[#991B1B] underline">
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Privilege code (e.g. ZAYVARAT10)"
                    className="flex-1 px-3 py-2 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 border border-[#1C1917] text-xs uppercase tracking-wider hover:bg-[#1C1917] hover:text-white transition-colors"
                  >
                    Apply
                  </button>
                </div>
              )}
              {couponFeedback && (
                <p
                  className={`text-[11px] mt-1.5 ${
                    couponFeedback.type === 'success' ? 'text-[#15803D]' : 'text-[#991B1B]'
                  }`}
                >
                  {couponFeedback.text}
                </p>
              )}
            </div>

            <div className="space-y-1.5 text-xs text-[#57534E] pt-2 border-t border-[#EFEAE1]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#1C1917] font-medium">{formatPKR(cartSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#15803D]">
                  <span>Privilege Discount</span>
                  <span>- {formatPKR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Insured Valet Shipping</span>
                <span className="text-[#1C1917]">
                  {shippingCost === 0 ? 'Complimentary' : formatPKR(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between text-base font-serif-luxury text-[#1C1917] pt-2 border-t border-[#E6DFD3]">
                <span>Total (PKR)</span>
                <span className="font-semibold">{formatPKR(cartTotal)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                navigate('checkout');
              }}
              className="w-full py-4 bg-[#1C1917] hover:bg-[#9A7B3E] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// CONFIGURABLE CHECKOUT PAGE
// ============================================================================

function CheckoutPage({
  cartItemsDetailed,
  cartSubtotal,
  discountAmount,
  shippingCost,
  cartTotal,
  appliedCoupon,
  currentUser,
  navigate,
  onPlaceOrder
}) {
  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [customerEmail, setCustomerEmail] = useState(currentUser?.email || '');
  const [customerPhone, setCustomerPhone] = useState(currentUser?.phone || '');
  const [street, setStreet] = useState(currentUser?.addresses?.[0]?.street || '');
  const [city, setCity] = useState(currentUser?.addresses?.[0]?.city || 'Lahore');
  const [deliveryMethod, setDeliveryMethod] = useState('insured-courier');
  const [paymentMethod, setPaymentMethod] = useState('bank-rtgs');
  const [placedOrder, setPlacedOrder] = useState(null);

  if (placedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20">
        <div className="bg-white border border-[#E6DFD3] p-8 sm:p-12 text-center">
          <CheckCircle2 className="w-12 h-12 text-[#9A7B3E] mx-auto mb-4 stroke-[1.5]" />
          <p className="text-xs uppercase tracking-[0.25em] text-[#9A7B3E]">
            Order Reservation Logged
          </p>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl text-[#1C1917] mt-2">
            Thank You, {placedOrder.customerName}
          </h1>
          <p className="text-sm text-[#57534E] mt-3 max-w-lg mx-auto leading-relaxed">
            Your order reference <strong className="text-[#1C1917]">{placedOrder.id}</strong> has been recorded. Payment settlement is configurable with our concierge desk—no online card charge was simulated.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={() => navigate('account', { tab: 'orders' })}
              className="px-7 py-3.5 bg-[#1C1917] text-white text-xs uppercase tracking-[0.18em]"
            >
              View Order History
            </button>
            <button
              onClick={() => navigate('home')}
              className="px-7 py-3.5 border border-[#1C1917] text-xs uppercase tracking-[0.18em]"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cartItemsDetailed.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif-luxury text-3xl text-[#1C1917]">Your Shopping Bag is Empty</h1>
        <button
          onClick={() => navigate('collection', { title: 'All Fine Jewellery' })}
          className="mt-6 px-8 py-3.5 bg-[#1C1917] text-white text-xs uppercase tracking-[0.18em]"
        >
          Browse Catalogue
        </button>
      </div>
    );
  }

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const newOrder = {
      id: `ZV-ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress: `${street}, ${city}`,
      deliveryMethod:
        deliveryMethod === 'insured-courier'
          ? 'Insured Armoured Courier'
          : 'Private Salon Collection (Lahore)',
      paymentMethod:
        paymentMethod === 'bank-rtgs'
          ? 'Bank Wire / RTGS Transfer'
          : 'Configurable Merchant Gateway',
      status: 'Awaiting Payment Verification',
      subtotal: cartSubtotal,
      discount: discountAmount,
      shipping: shippingCost,
      total: cartTotal,
      items: cartItemsDetailed.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
        selectedSize: i.selectedSize,
        image: i.product.images[0]
      }))
    };
    onPlaceOrder(newOrder);
    setPlacedOrder(newOrder);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
      <h1 className="font-serif-luxury text-4xl text-[#1C1917] mb-8">
        Private Checkout & Insured Dispatch
      </h1>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-[#E6DFD3] p-6 space-y-4">
            <h2 className="font-serif-luxury text-2xl">1. Patron Details</h2>
            <input
              type="text"
              required
              placeholder="Full Legal Name *"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full p-3 bg-[#FAF8F5] border border-[#D6CFC2] text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="email"
                required
                placeholder="Email Address *"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full p-3 bg-[#FAF8F5] border border-[#D6CFC2] text-sm"
              />
              <input
                type="tel"
                required
                placeholder="Mobile Number *"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full p-3 bg-[#FAF8F5] border border-[#D6CFC2] text-sm"
              />
            </div>
          </div>

          <div className="bg-white border border-[#E6DFD3] p-6 space-y-4">
            <h2 className="font-serif-luxury text-2xl">2. Shipping Address</h2>
            <input
              type="text"
              required
              placeholder="Street Address & Sector *"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              className="w-full p-3 bg-[#FAF8F5] border border-[#D6CFC2] text-sm"
            />
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full p-3 bg-[#FAF8F5] border border-[#D6CFC2] text-sm"
            >
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
              <option value="Faisalabad">Faisalabad</option>
              <option value="Multan">Multan</option>
            </select>
          </div>

          <div className="bg-white border border-[#E6DFD3] p-6 space-y-3">
            <h2 className="font-serif-luxury text-2xl">3. Delivery & Settlement</h2>
            <label className="flex items-center gap-3 p-3.5 border border-[#D6CFC2] text-xs">
              <input
                type="radio"
                checked={deliveryMethod === 'insured-courier'}
                onChange={() => setDeliveryMethod('insured-courier')}
                className="accent-[#9A7B3E]"
              />
              <span>Insured Armoured Valet Courier (Nationwide)</span>
            </label>
            <label className="flex items-center gap-3 p-3.5 border border-[#D6CFC2] text-xs">
              <input
                type="radio"
                checked={deliveryMethod === 'salon-pickup'}
                onChange={() => setDeliveryMethod('salon-pickup')}
                className="accent-[#9A7B3E]"
              />
              <span>Private Salon Collection (MM Alam Road, Lahore)</span>
            </label>
            <label className="flex items-center gap-3 p-3.5 border border-[#D6CFC2] text-xs">
              <input
                type="radio"
                checked={paymentMethod === 'bank-rtgs'}
                onChange={() => setPaymentMethod('bank-rtgs')}
                className="accent-[#9A7B3E]"
              />
              <span>Direct Bank Wire / RTGS Transfer (Configurable IBAN Invoice)</span>
            </label>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white border border-[#E6DFD3] p-6 sticky top-28 space-y-4">
            <h2 className="font-serif-luxury text-2xl border-b border-[#E6DFD3] pb-3">
              Order Summary
            </h2>
            {cartItemsDetailed.map(({ product, quantity, selectedSize, lineTotal }) => (
              <div key={`${product.id}-${selectedSize}`} className="flex justify-between text-xs py-1">
                <span>
                  {product.name} × {quantity}
                </span>
                <span className="font-medium">{formatPKR(lineTotal)}</span>
              </div>
            ))}
            <div className="border-t border-[#E6DFD3] pt-3 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPKR(cartSubtotal)}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-[#15803D]">
                  <span>Discount ({appliedCoupon.code})</span>
                  <span>- {formatPKR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Insured Shipping</span>
                <span>{shippingCost === 0 ? 'Complimentary' : formatPKR(shippingCost)}</span>
              </div>
              <div className="flex justify-between text-lg font-serif-luxury pt-2 border-t border-[#E6DFD3]">
                <span>Total (PKR)</span>
                <span className="font-semibold">{formatPKR(cartTotal)}</span>
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-[#1C1917] hover:bg-[#9A7B3E] text-white text-xs uppercase tracking-[0.2em] transition-colors"
            >
              Confirm Order Reservation
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// QUICK VIEW MODAL
// ============================================================================

function QuickViewModal({
  product,
  onClose,
  wishlist,
  toggleWishlist,
  addToCart,
  navigate
}) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'Standard');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />
      <div className="relative bg-[#FAF8F5] border border-[#E6DFD3] max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl z-10">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 bg-white flex items-center justify-center text-[#1C1917]"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[4/5] bg-[#F5EFE6]">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A7B3E]">
              {product.material} · {product.sku}
            </p>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#1C1917] mt-1">
              {product.name}
            </h3>
            <p className="text-lg font-medium text-[#1C1917] mt-2">{formatPKR(product.price)}</p>
            <p className="text-xs text-[#57534E] mt-3 leading-relaxed line-clamp-3">
              {product.description}
            </p>

            <div className="mt-4 space-y-1 text-xs bg-white p-3 border border-[#EAE3D5]">
              <p>
                <strong>Metal:</strong> {product.metalType}
              </p>
              <p>
                <strong>Stone:</strong> {product.stoneType}
              </p>
              <p>
                <strong>Weight:</strong> {product.weight}
              </p>
            </div>

            <div className="mt-4">
              <span className="block text-[11px] uppercase tracking-wider text-[#57534E] mb-1.5">
                Select Size
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3 py-1.5 text-xs border ${
                      selectedSize === sz ? 'bg-[#1C1917] text-white border-[#1C1917]' : 'bg-white border-[#D6CFC2]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex gap-2">
              <button
                onClick={() => {
                  addToCart(product, 1, selectedSize);
                  onClose();
                }}
                className="flex-1 py-3.5 bg-[#1C1917] hover:bg-[#9A7B3E] text-white text-xs uppercase tracking-[0.18em]"
              >
                Add to Bag
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className="px-4 border border-[#D6CFC2] bg-white flex items-center justify-center"
              >
                <Heart
                  className={`w-4 h-4 ${
                    wishlist.includes(product.id) ? 'fill-[#9A7B3E] text-[#9A7B3E]' : ''
                  }`}
                />
              </button>
            </div>
            <button
              onClick={() => {
                onClose();
                navigate('product', { productId: product.id });
              }}
              className="w-full py-2 text-xs uppercase tracking-[0.18em] text-[#9A7B3E] hover:underline"
            >
              View Full Product Details →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PATRON ACCOUNT & WISHLIST PORTAL
// ============================================================================

function AccountPage({
  initialTab,
  currentUser,
  setCurrentUser,
  registeredUsers,
  setRegisteredUsers,
  orders,
  wishlist,
  products,
  toggleWishlist,
  addToCart,
  navigate,
  showNotification
}) {
  const [authMode, setAuthMode] = useState('login');
  const [activeTab, setActiveTab] = useState(initialTab || 'profile');
  const [email, setEmail] = useState('zara.hayat@example.pk');
  const [password, setPassword] = useState('••••••••••••');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  // Allow guests to inspect their saved wishlist directly if they clicked the Wishlist icon
  if (!currentUser && activeTab === 'wishlist') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 pb-24">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E6DFD3]">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#9A7B3E]">Personal Curation</p>
            <h1 className="font-serif-luxury text-4xl text-[#1C1917] mt-1">
              Saved Wishlist ({wishlistProducts.length})
            </h1>
          </div>
          <button
            onClick={() => setActiveTab('profile')}
            className="px-6 py-3 bg-[#1C1917] text-white text-xs uppercase tracking-[0.18em]"
          >
            Sign In to Sync Account
          </button>
        </div>

        <div className="mt-10">
          {wishlistProducts.length === 0 ? (
            <div className="bg-white border border-[#E6DFD3] p-12 text-center">
              <p className="font-serif-luxury text-2xl">Your wishlist is currently empty.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {wishlistProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  isWishlisted={true}
                  onToggleWishlist={() => toggleWishlist(p.id)}
                  onAddToCart={() => addToCart(p)}
                  onQuickView={() => navigate('product', { productId: p.id })}
                  onSelect={() => navigate('product', { productId: p.id })}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white border border-[#E6DFD3] p-8 sm:p-10">
          <div className="text-center mb-8">
            <p className="text-xs uppercase tracking-[0.25em] text-[#9A7B3E]">Patron Concierge</p>
            <h1 className="font-serif-luxury text-3xl text-[#1C1917] mt-1">
              {authMode === 'login' ? 'Sign In' : 'Create Account'}
            </h1>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const existing = registeredUsers.find(
                (u) => u.email.toLowerCase() === email.trim().toLowerCase()
              );
              if (existing) {
                setCurrentUser(existing);
                showNotification(`Welcome back, ${existing.name}.`);
              } else {
                const created = {
                  id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
                  name: name || email.split('@')[0],
                  email,
                  phone: phone || '+92 300 0000000',
                  role: 'customer',
                  addresses: []
                };
                setRegisteredUsers((prev) => [...prev, created]);
                setCurrentUser(created);
                showNotification(`Signed in as ${created.name}.`);
              }
            }}
            className="space-y-4"
          >
            {authMode === 'register' && (
              <input
                type="text"
                required
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 bg-[#FAF8F5] border border-[#D6CFC2] text-sm"
              />
            )}
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-[#FAF8F5] border border-[#D6CFC2] text-sm"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-[#FAF8F5] border border-[#D6CFC2] text-sm"
            />
            <button
              type="submit"
              className="w-full py-3.5 bg-[#1C1917] hover:bg-[#9A7B3E] text-white text-xs uppercase tracking-[0.2em]"
            >
              {authMode === 'login' ? 'Sign In' : 'Register'}
            </button>
            <p className="text-xs text-center text-[#57534E] pt-2">
              {authMode === 'login' ? 'New to Zayvarat? ' : 'Already registered? '}
              <button
                type="button"
                onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                className="text-[#9A7B3E] underline"
              >
                {authMode === 'login' ? 'Create Account' : 'Sign In'}
              </button>
            </p>
          </form>
        </div>
      </div>
    );
  }

  const userOrders = orders.filter(
    (o) => o.customerEmail.toLowerCase() === currentUser.email.toLowerCase()
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E6DFD3]">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#9A7B3E]">Patron Sanctuary</p>
          <h1 className="font-serif-luxury text-4xl text-[#1C1917] mt-1">
            Welcome, {currentUser.name}
          </h1>
        </div>
        <button
          onClick={() => {
            setCurrentUser(null);
            showNotification('Signed out securely.');
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#1C1917] text-xs uppercase tracking-[0.18em]"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2 py-4 border-b border-[#E6DFD3] mb-8">
        {[
          { id: 'profile', label: 'Profile' },
          { id: 'orders', label: `Orders (${userOrders.length})` },
          { id: 'wishlist', label: `Wishlist (${wishlistProducts.length})` }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-5 py-2.5 text-xs uppercase tracking-[0.18em] ${
              activeTab === t.id ? 'bg-[#1C1917] text-white' : 'bg-white border border-[#E6DFD3]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <div className="bg-white border border-[#E6DFD3] p-6 max-w-xl space-y-3 text-sm">
          <h2 className="font-serif-luxury text-2xl">Patron Dossier</h2>
          <p>
            <strong>Name:</strong> {currentUser.name}
          </p>
          <p>
            <strong>Email:</strong> {currentUser.email}
          </p>
          <p>
            <strong>Phone:</strong> {currentUser.phone}
          </p>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="space-y-4">
          {userOrders.map((ord) => (
            <div key={ord.id} className="bg-white border border-[#E6DFD3] p-6 text-xs space-y-2">
              <div className="flex justify-between font-medium">
                <span className="text-[#9A7B3E]">{ord.id}</span>
                <span>{ord.status}</span>
                <span>{formatPKR(ord.total)}</span>
              </div>
              <p className="text-[#78716C]">Placed: {ord.date}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'wishlist' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              isWishlisted={true}
              onToggleWishlist={() => toggleWishlist(p.id)}
              onAddToCart={() => addToCart(p)}
              onQuickView={() => navigate('product', { productId: p.id })}
              onSelect={() => navigate('product', { productId: p.id })}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// AUTHORIZED ATELIER ADMIN PORTAL (ROLE-PROTECTED)
// ============================================================================

function AdminDashboardPage({
  currentUser,
  setCurrentUser,
  registeredUsers,
  products,
  setProducts,
  shopCategories,
  setShopCategories,
  collections,
  orders,
  setOrders,
  coupons,
  setCoupons,
  blogs,
  setBlogs,
  testimonials,
  setTestimonials,
  heroConfig,
  setHeroConfig,
  navigate,
  showNotification
}) {
  const [adminEmailInput, setAdminEmailInput] = useState('admin@zayvarat.pk');
  const [adminPassInput, setAdminPassInput] = useState('••••••••••••');
  const [adminTab, setAdminTab] = useState('overview');

  // Product Creation State (Supports multiple images)
  const [newProduct, setNewProduct] = useState({
    name: '',
    sku: '',
    price: '',
    material: 'Gold',
    category: 'Rings',
    metalType: '22K Hallmarked Yellow Gold',
    collection: 'Bridal Couture',
    stoneType: 'VVS-EF Diamond',
    weight: '12.00 Grams',
    stock: 4,
    description: '',
    image1: PHOTOS.catGold,
    image2: PHOTOS.ringAlt1,
    image3: PHOTOS.ringAlt2
  });

  // Role Guard: Protect Admin Portal from unauthorized access
  const isAuthorizedAdmin = currentUser && currentUser.role === 'admin';

  if (!isAuthorizedAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white border border-[#E6DFD3] p-8 sm:p-10">
          <div className="text-center mb-6">
            <Lock className="w-7 h-7 text-[#9A7B3E] mx-auto mb-2 stroke-[1.5]" />
            <p className="text-xs uppercase tracking-[0.25em] text-[#9A7B3E]">
              Restricted Atelier Access
            </p>
            <h1 className="font-serif-luxury text-3xl text-[#1C1917] mt-1">
              Atelier Admin Sign In
            </h1>
            <p className="text-xs text-[#78716C] mt-2">
              Authorized directors only. Demo credentials pre-filled for inspection.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const adminAccount = registeredUsers.find(
                (u) => u.role === 'admin' && u.email.toLowerCase() === adminEmailInput.trim().toLowerCase()
              );
              if (adminAccount) {
                setCurrentUser(adminAccount);
                showNotification('Authenticated as Atelier Director.');
              } else {
                showNotification('Unauthorized credentials. Use admin@zayvarat.pk.', 'error');
              }
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1">
                Director Email
              </label>
              <input
                type="email"
                required
                value={adminEmailInput}
                onChange={(e) => setAdminEmailInput(e.target.value)}
                className="w-full p-3 bg-[#FAF8F5] border border-[#D6CFC2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#57534E] mb-1">
                Security Passkey
              </label>
              <input
                type="password"
                required
                value={adminPassInput}
                onChange={(e) => setAdminPassInput(e.target.value)}
                className="w-full p-3 bg-[#FAF8F5] border border-[#D6CFC2] text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-[#1C1917] hover:bg-[#9A7B3E] text-white text-xs uppercase tracking-[0.2em]"
            >
              Enter Atelier Portal
            </button>
          </form>
        </div>
      </div>
    );
  }

  const handleCreateProduct = (e) => {
    e.preventDefault();
    const imagesList = [newProduct.image1, newProduct.image2, newProduct.image3].filter(Boolean);
    const created = {
      id: `ZV-${Date.now().toString().slice(-4)}`,
      sku: newProduct.sku || `ZV-22K-${Math.floor(100 + Math.random() * 900)}`,
      name: newProduct.name,
      price: Number(newProduct.price) || 250000,
      material: newProduct.material,
      categories: [newProduct.category],
      metalType: newProduct.metalType,
      collection: newProduct.collection,
      productType: newProduct.category,
      gender: 'Women',
      stoneType: newProduct.stoneType,
      weight: newProduct.weight,
      sizes: ['Standard'],
      stock: Number(newProduct.stock) || 1,
      isAvailable: Number(newProduct.stock) > 0,
      badge: 'New Arrival',
      isNew: true,
      isBestSeller: false,
      isSignature: false,
      images: imagesList.length > 0 ? imagesList : [PHOTOS.catGold],
      description:
        newProduct.description ||
        'Handcrafted fine jewellery creation from the Zayvarat Lahore atelier.',
      specs: {
        purity: newProduct.metalType,
        grossWeight: newProduct.weight,
        stoneDetails: newProduct.stoneType
      }
    };
    setProducts((prev) => [created, ...prev]);
    setNewProduct({
      name: '',
      sku: '',
      price: '',
      material: 'Gold',
      category: 'Rings',
      metalType: '22K Hallmarked Yellow Gold',
      collection: 'Bridal Couture',
      stoneType: 'VVS-EF Diamond',
      weight: '12.00 Grams',
      stock: 4,
      description: '',
      image1: PHOTOS.catGold,
      image2: PHOTOS.ringAlt1,
      image3: PHOTOS.ringAlt2
    });
    showNotification(`Published "${created.name}" with ${created.images.length} images.`);
  };

  const moveProductImage = (productId, index, direction) => {
    setProducts((prev) =>
      prev.map((prod) => {
        if (prod.id !== productId) return prod;
        const nextImages = [...prod.images];
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= nextImages.length) return prod;
        const temp = nextImages[index];
        nextImages[index] = nextImages[targetIndex];
        nextImages[targetIndex] = temp;
        return { ...prod, images: nextImages };
      })
    );
    showNotification('Updated product image sequence.');
  };

  const navTabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Products & Images', icon: Package },
    { id: 'categories', label: 'Categories & Collections', icon: Layers },
    { id: 'video', label: 'Hero Video & Content', icon: Video },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'discounts', label: 'Discounts', icon: Percent },
    { id: 'blogs', label: 'Journal & Testimonials', icon: FileText }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E6DFD3]">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#9A7B3E]">
            Authenticated: {currentUser.name}
          </p>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl text-[#1C1917] mt-1">
            ZAYVARAT Atelier Admin
          </h1>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('home')}
            className="px-5 py-2.5 bg-[#1C1917] text-white text-xs uppercase tracking-[0.18em]"
          >
            View Storefront
          </button>
          <button
            onClick={() => setCurrentUser(null)}
            className="px-4 py-2.5 border border-[#1C1917] text-xs uppercase tracking-[0.18em]"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3 space-y-1">
          {navTabs.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setAdminTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-[0.15em] transition-colors ${
                  adminTab === item.id
                    ? 'bg-[#1C1917] text-white font-medium'
                    : 'bg-white border border-[#EAE3D5] text-[#44403C] hover:border-[#9A7B3E]'
                }`}
              >
                <Icon className="w-4 h-4 text-[#C5A059]" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-9">
          {adminTab === 'overview' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white border border-[#E6DFD3] p-5">
                <span className="text-xs uppercase text-[#78716C]">Catalogue Pieces</span>
                <p className="font-serif-luxury text-3xl mt-2">{products.length}</p>
              </div>
              <div className="bg-white border border-[#E6DFD3] p-5">
                <span className="text-xs uppercase text-[#78716C]">Categories Covered</span>
                <p className="font-serif-luxury text-3xl mt-2">{shopCategories.length}</p>
              </div>
              <div className="bg-white border border-[#E6DFD3] p-5">
                <span className="text-xs uppercase text-[#78716C]">Orders</span>
                <p className="font-serif-luxury text-3xl mt-2">{orders.length}</p>
              </div>
              <div className="bg-white border border-[#E6DFD3] p-5">
                <span className="text-xs uppercase text-[#78716C]">Order Volume</span>
                <p className="font-serif-luxury text-2xl mt-2">
                  {formatPKR(orders.reduce((s, o) => s + o.total, 0))}
                </p>
              </div>
            </div>
          )}

          {adminTab === 'products' && (
            <div className="space-y-8">
              <form
                onSubmit={handleCreateProduct}
                className="bg-white border border-[#E6DFD3] p-6 space-y-4"
              >
                <h2 className="font-serif-luxury text-2xl">Add Product with Multi-Angle Gallery</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Product Name *"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    className="sm:col-span-2 p-2.5 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                  />
                  <input
                    type="text"
                    required
                    placeholder="SKU *"
                    value={newProduct.sku}
                    onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                    className="p-2.5 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                  />
                  <input
                    type="number"
                    required
                    placeholder="Price (PKR) *"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    className="p-2.5 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                  />
                  <select
                    value={newProduct.material}
                    onChange={(e) => setNewProduct({ ...newProduct, material: e.target.value })}
                    className="p-2.5 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                  >
                    <option value="Gold">Gold</option>
                    <option value="Diamond">Diamond</option>
                  </select>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="p-2.5 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                  >
                    {ALL_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Primary Image URL"
                    value={newProduct.image1}
                    onChange={(e) => setNewProduct({ ...newProduct, image1: e.target.value })}
                    className="p-2.5 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Detail / Alternate Image URL 2"
                    value={newProduct.image2}
                    onChange={(e) => setNewProduct({ ...newProduct, image2: e.target.value })}
                    className="p-2.5 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Worn / Lifestyle Image URL 3"
                    value={newProduct.image3}
                    onChange={(e) => setNewProduct({ ...newProduct, image3: e.target.value })}
                    className="p-2.5 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#1C1917] text-white text-xs uppercase tracking-[0.18em]"
                >
                  Publish Creation
                </button>
              </form>

              <div className="bg-white border border-[#E6DFD3] p-6 space-y-4">
                <h3 className="font-serif-luxury text-2xl">Catalogue Stock & Image Ordering</h3>
                <div className="divide-y divide-[#EFEAE1]">
                  {products.map((prod) => (
                    <div
                      key={prod.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                    >
                      <div className="space-y-1">
                        <p className="font-medium text-sm text-[#1C1917]">{prod.name}</p>
                        <p className="text-[#78716C]">
                          {prod.sku} · {prod.material} · {prod.categories.join(', ')} ·{' '}
                          {formatPKR(prod.price)}
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          {prod.images.map((img, idx) => (
                            <div key={idx} className="relative group border border-[#D6CFC2]">
                              <img src={img} alt="" className="w-10 h-12 object-cover" />
                              <div className="flex justify-center bg-[#1C1917] text-white text-[9px]">
                                <button
                                  type="button"
                                  onClick={() => moveProductImage(prod.id, idx, -1)}
                                  className="px-1 hover:text-[#C5A059]"
                                >
                                  ←
                                </button>
                                <button
                                  type="button"
                                  onClick={() => moveProductImage(prod.id, idx, 1)}
                                  className="px-1 hover:text-[#C5A059]"
                                >
                                  →
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <label className="text-[#78716C]">Stock:</label>
                        <input
                          type="number"
                          min={0}
                          value={prod.stock}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setProducts((prev) =>
                              prev.map((item) =>
                                item.id === prod.id
                                  ? { ...item, stock: val, isAvailable: val > 0 }
                                  : item
                              )
                            );
                          }}
                          className="w-16 p-1.5 border border-[#D6CFC2] text-center"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {adminTab === 'categories' && (
            <div className="bg-white border border-[#E6DFD3] p-6 space-y-5">
              <h2 className="font-serif-luxury text-2xl">Homepage Category Imagery</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {shopCategories.map((cat) => (
                  <div key={cat.id} className="p-3 border border-[#E6DFD3] flex items-center gap-3">
                    <img src={cat.image} alt={cat.title} className="w-14 h-14 object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="font-serif-luxury text-lg">{cat.title}</p>
                      <input
                        type="text"
                        value={cat.image}
                        onChange={(e) => {
                          const nextUrl = e.target.value;
                          setShopCategories((prev) =>
                            prev.map((c) => (c.id === cat.id ? { ...c, image: nextUrl } : c))
                          );
                        }}
                        className="w-full p-1.5 bg-[#FAF8F5] border border-[#D6CFC2] text-[11px] mt-1"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {adminTab === 'video' && (
            <div className="bg-white border border-[#E6DFD3] p-6 space-y-4">
              <h2 className="font-serif-luxury text-2xl">
                Hero Video & Announcement Configuration
              </h2>
              <div className="p-4 bg-[#F4EFE6] border border-[#C5A059]/50 space-y-2">
                <label className="block text-xs uppercase tracking-wider font-medium text-[#1C1917]">
                  Upload Local Bridal Video File (.MP4 / .WebM — Auto-plays Muted)
                </label>
                <input
                  type="file"
                  accept="video/mp4,video/webm,video/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const localVideoUrl = URL.createObjectURL(file);
                      setHeroConfig({ ...heroConfig, desktopUrl: localVideoUrl });
                      showNotification(`Loaded "${file.name}" into the Hero section (muted autoplay).`);
                    }
                  }}
                  className="block w-full text-xs text-[#44403C] file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-[#1C1917] file:text-white file:text-xs file:uppercase file:tracking-wider hover:file:bg-[#9A7B3E]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-[#57534E] mb-1">
                  Or Direct MP4 Video URL (Autoplay, Muted, Loop)
                </label>
                <input
                  type="text"
                  placeholder="https://example.com/bridal-video.mp4"
                  value={heroConfig.desktopUrl}
                  onChange={(e) => setHeroConfig({ ...heroConfig, desktopUrl: e.target.value })}
                  className="w-full p-2.5 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-[#57534E] mb-1">
                  Fallback Poster Image URL
                </label>
                <input
                  type="text"
                  value={heroConfig.posterUrl}
                  onChange={(e) => setHeroConfig({ ...heroConfig, posterUrl: e.target.value })}
                  className="w-full p-2.5 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-[#57534E] mb-1">Hero Headline</label>
                <input
                  type="text"
                  value={heroConfig.headline}
                  onChange={(e) => setHeroConfig({ ...heroConfig, headline: e.target.value })}
                  className="w-full p-2.5 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-[#57534E] mb-1">Hero Subtitle</label>
                <input
                  type="text"
                  value={heroConfig.subtitle}
                  onChange={(e) => setHeroConfig({ ...heroConfig, subtitle: e.target.value })}
                  className="w-full p-2.5 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-[#57534E] mb-1">
                  Top Announcement Bar Text
                </label>
                <input
                  type="text"
                  value={heroConfig.announcement}
                  onChange={(e) => setHeroConfig({ ...heroConfig, announcement: e.target.value })}
                  className="w-full p-2.5 bg-[#FAF8F5] border border-[#D6CFC2] text-xs"
                />
              </div>
              <button
                onClick={() => showNotification('Hero video and editorial settings saved.')}
                className="px-6 py-3 bg-[#1C1917] text-white text-xs uppercase tracking-[0.18em]"
              >
                Apply Changes
              </button>
            </div>
          )}

          {adminTab === 'orders' && (
            <div className="bg-white border border-[#E6DFD3] p-6 space-y-4">
              <h2 className="font-serif-luxury text-2xl">Patron Order Reservations</h2>
              {orders.map((ord) => (
                <div key={ord.id} className="p-4 border border-[#E6DFD3] text-xs space-y-1.5">
                  <div className="flex justify-between items-center">
                    <strong>
                      {ord.id} — {ord.customerName}
                    </strong>
                    <select
                      value={ord.status}
                      onChange={(e) => {
                        const next = e.target.value;
                        setOrders((prev) =>
                          prev.map((o) => (o.id === ord.id ? { ...o, status: next } : o))
                        );
                      }}
                      className="p-1.5 border border-[#D6CFC2]"
                    >
                      <option value="Awaiting Payment Verification">Awaiting Payment Verification</option>
                      <option value="Dispatched via Insured Courier">Dispatched via Insured Courier</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>
                  <p className="text-[#57534E]">Total: {formatPKR(ord.total)}</p>
                </div>
              ))}
            </div>
          )}

          {adminTab === 'customers' && (
            <div className="bg-white border border-[#E6DFD3] p-6">
              <h2 className="font-serif-luxury text-2xl mb-4">Patron Directory</h2>
              {registeredUsers.map((u) => (
                <div key={u.id} className="py-2.5 border-b border-[#EFEAE1] text-xs flex justify-between">
                  <span>
                    {u.name} ({u.email})
                  </span>
                  <span className="uppercase text-[#9A7B3E]">{u.role}</span>
                </div>
              ))}
            </div>
          )}

          {adminTab === 'discounts' && (
            <div className="bg-white border border-[#E6DFD3] p-6 space-y-4">
              <h2 className="font-serif-luxury text-2xl">Privilege Codes</h2>
              {coupons.map((c) => (
                <div key={c.code} className="py-2 border-b border-[#EFEAE1] text-xs flex justify-between">
                  <span>
                    <strong>{c.code}</strong> — {c.description}
                  </span>
                  <button
                    onClick={() => setCoupons((prev) => prev.filter((i) => i.code !== c.code))}
                    className="text-[#991B1B]"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          {adminTab === 'blogs' && (
            <div className="bg-white border border-[#E6DFD3] p-6 space-y-6">
              <h2 className="font-serif-luxury text-2xl">Journal & Sample Testimonials</h2>
              <div className="space-y-2 text-xs">
                <p className="font-semibold uppercase text-[#9A7B3E]">Published Journal Articles</p>
                {blogs.map((b) => (
                  <div key={b.id} className="py-2 border-b border-[#EFEAE1] flex justify-between">
                    <span>{b.title}</span>
                    <button
                      onClick={() => setBlogs((prev) => prev.filter((i) => i.id !== b.id))}
                      className="text-[#991B1B]"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
              <div className="space-y-2 text-xs">
                <p className="font-semibold uppercase text-[#9A7B3E]">Sample Testimonials</p>
                {testimonials.map((t) => (
                  <div key={t.id} className="py-2 border-b border-[#EFEAE1] flex justify-between">
                    <span>
                      {t.name}: “{t.quote.slice(0, 60)}...”
                    </span>
                    <button
                      onClick={() =>
                        setTestimonials((prev) => prev.filter((i) => i.id !== t.id))
                      }
                      className="text-[#991B1B]"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// EDITORIAL PAGES (ABOUT, CONTACT, JOURNAL, POLICIES)
// ============================================================================

function AboutPage({ navigate }) {
  return (
    <div className="pb-24">
      <div className="bg-[#F3ECE1] border-b border-[#E6DFD3] py-16 px-4 text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-[#9A7B3E]">EST. 1984 · PAKISTAN</p>
        <h1 className="font-serif-luxury text-4xl sm:text-5xl text-[#1C1917] mt-2">
          A Legacy of Craftsmanship
        </h1>
      </div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        <div className="aspect-[16/8] overflow-hidden border border-[#E6DFD3]">
          <LuxuryImage
            src={PHOTOS.craftsmanship}
            alt="Zayvarat Lahore Atelier"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-[#44403C] leading-relaxed">
          <p>
            Established in Lahore in 1984, Zayvarat was founded to safeguard the poetic artistry of Pakistani haute joaillerie—uniting hand-granulated 22K gold, uncut Polki, and royal Kundan techniques with international gemological integrity.
          </p>
          <p>
            Every solitaire diamond is independently certified by GIA in VVS-EF clarity and color grades, and every 22K gold creation carries our 916 hallmark alongside transparent net weight documentation.
          </p>
        </div>
        <div className="text-center">
          <button
            onClick={() => navigate('collection', { title: 'All Fine Jewellery' })}
            className="px-8 py-4 bg-[#1C1917] text-white text-xs uppercase tracking-[0.2em]"
          >
            Discover the Collection
          </button>
        </div>
      </div>
    </div>
  );
}

function ContactPage({ showNotification }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pb-24">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-xs uppercase tracking-[0.28em] text-[#9A7B3E]">Private Salons</p>
        <h1 className="font-serif-luxury text-4xl sm:text-5xl text-[#1C1917] mt-2">
          Lahore · Karachi · Islamabad
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 bg-[#F4EFE6] border border-[#E6DFD3] p-8 space-y-5 text-xs">
          <div>
            <h3 className="font-serif-luxury text-2xl text-[#1C1917]">Lahore Flagship</h3>
            <p className="text-[#57534E] mt-1">{BRAND.flagship}</p>
          </div>
          <div>
            <h3 className="font-serif-luxury text-2xl text-[#1C1917]">Karachi Salon</h3>
            <p className="text-[#57534E] mt-1">Block 4, Clifton, Karachi</p>
          </div>
          <div>
            <h3 className="font-serif-luxury text-2xl text-[#1C1917]">Islamabad Boutique</h3>
            <p className="text-[#57534E] mt-1">F-7 Markaz, Islamabad</p>
          </div>
          <div className="pt-4 border-t border-[#D6CFC2] space-y-2">
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#9A7B3E]" /> {BRAND.phone}
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#9A7B3E]" /> {BRAND.email}
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            showNotification('Your appointment inquiry has been received by our concierge.');
            setForm({ name: '', email: '', message: '' });
          }}
          className="lg:col-span-7 bg-white border border-[#E6DFD3] p-8 space-y-4"
        >
          <h2 className="font-serif-luxury text-2xl">Book a Private Consultation</h2>
          <input
            type="text"
            required
            placeholder="Your Name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-3 bg-[#FAF8F5] border border-[#D6CFC2] text-sm"
          />
          <input
            type="email"
            required
            placeholder="Email Address *"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-3 bg-[#FAF8F5] border border-[#D6CFC2] text-sm"
          />
          <textarea
            required
            rows={4}
            placeholder="Tell us about the jewellery piece or bridal occasion..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full p-3 bg-[#FAF8F5] border border-[#D6CFC2] text-sm"
          />
          <button
            type="submit"
            className="px-8 py-3.5 bg-[#1C1917] hover:bg-[#9A7B3E] text-white text-xs uppercase tracking-[0.2em]"
          >
            Send Inquiry
          </button>
        </form>
      </div>
    </div>
  );
}

function BlogPage({ blogs, selectedBlogId, navigate }) {
  const activePost = selectedBlogId ? blogs.find((b) => b.id === selectedBlogId) : null;

  if (activePost) {
    return (
      <article className="max-w-3xl mx-auto px-4 py-16 pb-24">
        <button
          onClick={() => navigate('blog')}
          className="text-xs uppercase tracking-[0.18em] text-[#9A7B3E] mb-6 inline-block"
        >
          ← Back to Jewellery Journal
        </button>
        <p className="text-xs uppercase tracking-[0.2em] text-[#78716C]">
          {activePost.category} · {activePost.date}
        </p>
        <h1 className="font-serif-luxury text-3xl sm:text-5xl text-[#1C1917] mt-2 leading-tight">
          {activePost.title}
        </h1>
        <div className="aspect-[16/9] overflow-hidden my-8 border border-[#E6DFD3]">
          <LuxuryImage src={activePost.image} alt={activePost.title} className="w-full h-full object-cover" />
        </div>
        <p className="text-base text-[#292524] leading-relaxed whitespace-pre-line">
          {activePost.content}
        </p>
      </article>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pb-24">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-xs uppercase tracking-[0.26em] text-[#9A7B3E]">The Zayvarat Journal</p>
        <h1 className="font-serif-luxury text-4xl sm:text-5xl text-[#1C1917] mt-2">
          Editorial Guides & Inspiration
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogs.map((post) => (
          <div key={post.id} className="bg-white border border-[#E6DFD3] flex flex-col justify-between">
            <div>
              <div className="aspect-[16/10] overflow-hidden">
                <LuxuryImage src={post.image} alt={post.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B3E]">
                  {post.category}
                </span>
                <h2 className="font-serif-luxury text-2xl text-[#1C1917] mt-2">{post.title}</h2>
                <p className="text-xs text-[#57534E] mt-3 leading-relaxed">{post.excerpt}</p>
              </div>
            </div>
            <div className="px-6 pb-6">
              <button
                onClick={() => navigate('blog', { blogId: post.id })}
                className="text-xs uppercase tracking-[0.18em] text-[#1C1917] hover:text-[#9A7B3E] font-medium"
              >
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PolicyPage({ policyType, navigate }) {
  const titles = {
    privacy: 'Privacy & Patron Confidentiality Policy',
    terms: 'Terms & Conditions of Sale',
    shipping: 'Insured Shipping, Returns & Lifetime Buyback'
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 pb-24">
      <button
        onClick={() => navigate('home')}
        className="text-xs uppercase tracking-[0.18em] text-[#9A7B3E] mb-6 inline-block"
      >
        ← Return Home
      </button>
      <h1 className="font-serif-luxury text-4xl text-[#1C1917]">
        {titles[policyType] || titles.shipping}
      </h1>
      <div className="mt-6 space-y-4 text-sm text-[#44403C] leading-relaxed bg-white border border-[#E6DFD3] p-8">
        <p>
          Every creation acquired from Zayvarat is accompanied by an official Certificate of Authenticity detailing net gold weight, karatage hallmark (22K / 18K), and gemstone/GIA diamond grading.
        </p>
        <p>
          <strong>Insured Nationwide Dispatch:</strong> Orders above PKR 150,000 receive complimentary insured armoured courier delivery across Pakistan.
        </p>
        <p>
          <strong>7-Day Exchange & Lifetime Buyback:</strong> Unworn creations with intact security seals and certificates may be exchanged within 7 days, and all Zayvarat 22K gold and certified diamond pieces carry our transparent lifetime buyback schedule.
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// SECTION 13: LUXURY FOOTER
// ============================================================================

function Footer({ navigate, showNotification }) {
  const [footerEmail, setFooterEmail] = useState('');

  return (
    <footer className="bg-[#181512] text-[#D6D3D1] border-t border-[#2E2924]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <span className="font-serif-luxury text-3xl tracking-[0.24em] text-[#FAF8F5] block">
                {BRAND.name}
              </span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059]">
                EST. 1984 · PAKISTAN
              </span>
            </div>
            <p className="text-xs text-[#A8A29E] leading-relaxed max-w-sm">
              Fine Pakistani haute joaillerie. Handcrafted 22K hallmarked gold, GIA-certified VVS diamonds, and heirloom bridal suites.
            </p>
            <div className="pt-2 space-y-1.5 text-xs text-[#A8A29E]">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" /> {BRAND.flagship}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" /> {BRAND.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C5A059]" /> {BRAND.email}
              </p>
            </div>
          </div>

          {/* About & House */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#FAF8F5] font-semibold">
              The House
            </h4>
            <ul className="space-y-2 text-xs text-[#A8A29E]">
              <li>
                <button onClick={() => navigate('about')} className="hover:text-[#D8B979]">
                  About Zayvarat
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    navigate('collection', { title: 'Bridal Couture', collectionName: 'Bridal Couture' })
                  }
                  className="hover:text-[#D8B979]"
                >
                  Bridal Collections
                </button>
              </li>
              <li>
                <button onClick={() => navigate('blog')} className="hover:text-[#D8B979]">
                  Jewellery Journal
                </button>
              </li>
              <li>
                <button onClick={() => navigate('contact')} className="hover:text-[#D8B979]">
                  Contact Salons
                </button>
              </li>
            </ul>
          </div>

          {/* Jewellery Categories */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#FAF8F5] font-semibold">
              Categories
            </h4>
            <ul className="space-y-2 text-xs text-[#A8A29E]">
              {['Gold', 'Diamond', 'Rings', 'Earrings', 'Necklaces', 'Bangles', 'Watches'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      if (item === 'Gold' || item === 'Diamond') {
                        navigate('collection', { title: `${item} Jewellery`, material: item, category: 'All' });
                      } else {
                        navigate('collection', { title: item, material: 'All', category: item });
                      }
                    }}
                    className="hover:text-[#D8B979]"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support & Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#FAF8F5] font-semibold">
              Newsletter & Client Care
            </h4>
            <p className="text-xs text-[#A8A29E] leading-relaxed">
              Receive private collection previews and gemological insights.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!footerEmail.trim()) return;
                showNotification('Subscribed to Zayvarat Private Dispatches.');
                setFooterEmail('');
              }}
              className="flex gap-2"
            >
              <input
                type="email"
                required
                value={footerEmail}
                onChange={(e) => setFooterEmail(e.target.value)}
                placeholder="Email address"
                className="flex-1 px-3.5 py-2.5 bg-[#24201C] border border-[#3B352E] text-xs text-white focus:outline-none focus:border-[#C5A059]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#C5A059] text-[#1C1917] text-xs uppercase tracking-wider font-semibold"
              >
                Join
              </button>
            </form>

            <div className="pt-2 flex flex-wrap gap-4 text-[11px] text-[#A8A29E]">
              <button onClick={() => navigate('policy', { type: 'shipping' })} className="hover:text-white">
                Shipping & Returns
              </button>
              <button onClick={() => navigate('policy', { type: 'privacy' })} className="hover:text-white">
                Privacy Policy
              </button>
              <button onClick={() => navigate('policy', { type: 'terms' })} className="hover:text-white">
                Terms & Conditions
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#2E2924] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#78716C]">
          <p>© {new Date().getFullYear()} ZAYVARAT · EST. 1984 · PAKISTAN. All Rights Reserved.</p>
          <p>Prices in PKR · 916 Hallmarked Gold & GIA Certified Diamonds</p>
        </div>
      </div>
    </footer>
  );
}