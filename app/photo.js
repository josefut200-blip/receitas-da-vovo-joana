export function recipePhoto(basePath, filename) {
  if (/^https?:\/\//i.test(filename)) return filename;
  return basePath+'/pratos/'+filename.replace(/\.jpg$/i,'.webp');
}
