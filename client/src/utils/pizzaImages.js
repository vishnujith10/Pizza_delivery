import pepperBarbecueChicken from '../Images/PEPPER BARBECUE CHICKEN.jpg';
import farmHouse from '../Images/FARM HOUSE.jpg';
import mexicanGreenWave from '../Images/MEXICAN GREEN WAVE.jpg';
import chickenGoldenDelight from '../Images/CHICKEN GOLDEN DELIGHT.jpg';
import nonVegSupreme from '../Images/NON VEG SUPREME.png';
import chickenPepperoni from '../Images/CHICKEN PEPPERONI.jpg';

export const LOCAL_PIZZA_IMAGES = {
  'PEPPER BARBECUE CHICKEN': pepperBarbecueChicken,
  'FARM HOUSE': farmHouse,
  'MEXICAN GREEN WAVE': mexicanGreenWave,
  'CHICKEN GOLDEN DELIGHT': chickenGoldenDelight,
  'NON VEG SUPREME': nonVegSupreme,
  'CHICKEN PEPPERONI': chickenPepperoni,
};

const FILENAME_MAP = {
  'PEPPER BARBECUE CHICKEN.jpg': pepperBarbecueChicken,
  'FARM HOUSE.jpg': farmHouse,
  'MEXICAN GREEN WAVE.jpg': mexicanGreenWave,
  'CHICKEN GOLDEN DELIGHT.jpg': chickenGoldenDelight,
  'NON VEG SUPREME.png': nonVegSupreme,
  'CHICKEN PEPPERONI.jpg': chickenPepperoni,
};

/**
 * Resolves a pizza's image field to a bundled src/Images asset when matching
 * a local filename or legacy placeholder path, preserving external URLs.
 */
export function resolvePizzaImage(image, name) {
  if (image) {
    const filename = image.split('/').pop();
    if (FILENAME_MAP[filename]) {
      return FILENAME_MAP[filename];
    }
  }

  if (!image || image.startsWith('/images/') || image.includes('dominos.co.in')) {
    const key = (name || '').trim().toUpperCase();
    if (LOCAL_PIZZA_IMAGES[key]) {
      return LOCAL_PIZZA_IMAGES[key];
    }
  }

  return image;
}
