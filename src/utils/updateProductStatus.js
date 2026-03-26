export const updateProductStatus = (product) => {

  if (product.quantity === 0) {
    product.status = "Out Of Stock";
  } 
  else if (product.quantity <= product.reorderLevel) {
    product.status = "Low Stock";
  } 
  else {
    product.status = "In Stock";
  }

  return product;
};