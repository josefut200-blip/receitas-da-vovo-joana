export function recipePhoto(basePath, filename) {
  return basePath+'/pratos/'+filename.replace(/\.jpg$/i,'.webp');
}
