import { campusMap } from './game/map.js';
import { campusImages, spritesInDepthOrder } from './game/campus-assets.js';
import { paintCampusGround } from './game/campus-art.js';

const canvas = document.querySelector('#campus-preview');
canvas.width = campusMap.width;
canvas.height = campusMap.height;
const ctx = canvas.getContext('2d');

const images = new Map();
const loadImage = ({ key, url }) => new Promise(resolve => {
  const image = new Image();
  image.onload = () => {
    images.set(key, image);
    resolve();
  };
  image.onerror = resolve;
  image.src = url;
});

await Promise.all(campusImages.map(loadImage));
paintCampusGround(ctx, campusMap, key => images.get(key));
for (const { texture, x, y, originX, scale } of spritesInDepthOrder(campusMap)) {
  const image = images.get(texture);
  if (!image) continue;
  const width = image.width * scale;
  const height = image.height * scale;
  ctx.drawImage(image, x - width * originX, y - height, width, height);
}
