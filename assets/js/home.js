import { campusMap } from './game/map.js';
import { paintCampus, paintPreviewLabels } from './game/campus-art.js';

const canvas = document.querySelector('#campus-preview');
canvas.width = campusMap.width;
canvas.height = campusMap.height;
const ctx = canvas.getContext('2d');

function drawPreview(background) {
  if (background) {
    ctx.drawImage(background, 0, 0, campusMap.width, campusMap.height);
  } else {
    paintCampus(ctx, campusMap);
  }
  paintPreviewLabels(ctx, campusMap.buildings);
}

drawPreview();
if (campusMap.background) {
  const image = new Image();
  image.onload = () => drawPreview(image);
  image.src = campusMap.background;
}
