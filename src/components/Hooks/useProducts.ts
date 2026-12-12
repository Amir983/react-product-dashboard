import { useState } from "react";
import type { IProduct } from "../../interfaces/interface";
import { productList } from "../../data";
import { v4 as uuid } from "uuid";
export function useProducts() {
  const [products, setProducts] = useState<IProduct[]>(productList);
  const addProduct = (newProduct: Omit<IProduct, "id">) => {
    setProducts((prevProducts) => [
      ...prevProducts,
      { ...newProduct, id: uuid() },
    ]);
  };
  const removeProduct = (id: string | undefined) => {
    setProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== id),
    );
  };
  const updateProduct = (updatedProduct: IProduct) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product,
      ),
    );
  };
  return { products, addProduct, removeProduct, updateProduct };
}
