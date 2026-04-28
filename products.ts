export interface Product {
  id: string
  name: string
  category: 'game' | 'app'
  image: string
  packages: {
    name: string
    price: string
    value: string
  }[]
}

export const products: Product[] = [
  {
    id: 'roblox',
    name: 'Roblox',
    category: 'game',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Roblox_player_icon_black.svg',
    packages: [
      { name: '400 Robux', price: '.99', value: '400' },
      { name: '800 Robux', price: '.99', value: '800' },
      { name: '1700 Robux', price: '9.99', value: '1700' },
      { name: '4500 Robux', price: '9.99', value: '4500' },
      { name: '10000 Robux', price: '9.99', value: '10000' }
    ]
  },
  {
    id: 'codm',
    name: 'Call of Duty Mobile',
    category: 'game',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Call_of_Duty_Mobile_logo.png',
    packages: [
      { name: '80 CP', price: '-bash.99', value: '80' },
      { name: '400 CP', price: '.99', value: '400' },
      { name: '800 CP', price: '.99', value: '800' },
      { name: '2000 CP', price: '4.99', value: '2000' },
      { name: '4000 CP', price: '9.99', value: '4000' }
    ]
  },
  {
    id: 'pubg',
    name: 'PUBG Mobile',
    category: 'game',
    image: 'https://upload.wikimedia.org/wikipedia/en/3/30/PUBG_Mobile_logo.png',
    packages: [
      { name: '60 UC', price: '-bash.99', value: '60' },
      { name: '300+25 UC', price: '.99', value: '325' },
      { name: '600+60 UC', price: '.99', value: '660' },
      { name: '1500+300 UC', price: '4.99', value: '1800' },
      { name: '3000+850 UC', price: '9.99', value: '3850' }
    ]
  },
  {
    id: 'blood-strike',
    name: 'Blood Strike',
    category: 'game',
    image: 'https://upload.wikimedia.org/wikipedia/en/2/22/Blood_Strike_Logo.png',
    packages: [
      { name: '100 Gold', price: '-bash.99', value: '100' },
      { name: '500 Gold', price: '.99', value: '500' },
      { name: '1000 Gold', price: '.99', value: '1000' },
      { name: '2000 Gold', price: '9.99', value: '2000' }
    ]
  },
  {
    id: 'genshin',
    name: 'Genshin Impact',
    category: 'game',
    image: 'https://upload.wikimedia.org/wikipedia/en/5/5d/Genshin_Impact_logo.png',
    packages: [
      { name: '60 Genesis Crystals', price: '-bash.99', value: '60' },
      { name: '300 Genesis Crystals', price: '.99', value: '300' },
      { name: '980 Genesis Crystals', price: '4.99', value: '980' },
      { name: '1980 Genesis Crystals', price: '9.99', value: '1980' },
      { name: '3280 Genesis Crystals', price: '9.99', value: '3280' }
    ]
  },
  {
    id: 'yt-premium',
    name: 'YouTube Music & Premium',
    category: 'app',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/dd/YouTube_Premium_logo.svg',
    packages: [
      { name: 'YT Music 1 Month', price: '0.99', value: 'music_1mo' },
      { name: 'Premium 1 Month Individual', price: '3.99', value: '1mo' },
      { name: 'Premium 1 Year Individual', price: '39.99', value: '1yr' },
      { name: 'Premium 1 Month Family', price: '2.99', value: '1mo_fam' }
    ]
  },
  {
    id: 'crunchyroll',
    name: 'Crunchyroll Premium',
    category: 'app',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Crunchyroll_Logo.svg',
    packages: [
      { name: 'Fan (1 Month)', price: '.99', value: 'fan' },
      { name: 'Mega Fan (1 Month)', price: '.99', value: 'mega' },
      { name: 'Mega Fan (1 Year)', price: '9.99', value: 'mega_yr' }
    ]
  },
  {
    id: 'amazon-prime',
    name: 'Amazon Prime',
    category: 'app',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.svg',
    packages: [
      { name: 'Monthly', price: '4.99', value: 'mo' },
      { name: 'Annual', price: '39.00', value: 'yr' }
    ]
  }
]
