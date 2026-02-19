export function getImagePath(filename: string): string {
  return `/assets/generated/${filename}`;
}

export const IMAGES = {
  logo: 'logo.dim_200x200.png',
  heroBanner: 'hero-banner.dim_1400x500.png',
  categoryElectronics: 'category-electronics.dim_800x300.png',
  categoryClothing: 'category-clothing.dim_800x300.png',
  categoryHome: 'category-home.dim_800x300.png',
  productHeadphones: 'product-headphones.dim_600x600.png',
  productJacket: 'product-jacket.dim_600x600.png',
  productVase: 'product-vase.dim_600x600.png',
  productWatch: 'product-watch.dim_600x600.png',
  productBag: 'product-bag.dim_600x600.png',
  productLamp: 'product-lamp.dim_600x600.png',
};
