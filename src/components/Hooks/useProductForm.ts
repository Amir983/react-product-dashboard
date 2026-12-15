import { useState } from "react";
import type { IProduct } from "../../interfaces/interface";
const emptyProduct: IProduct = {
  title: "",
  description: "",
  imageURL: "",
  price: "",
  colors: [],
  category: {
    name: "",
    imageURL: "",
  },
};
export function useProductForm(initialValues?: IProduct) {
  const [product, setProduct] = useState<IProduct>(
    initialValues ? initialValues : emptyProduct,
  );
  const [errors, setErrors] = useState({
    title: "",
    description: "",
    imageURL: "",
    price: "",
    colors: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setProduct((prevProduct) => ({
      ...prevProduct,
      [name]: value,
    }));
    // Clear error for this field if it exists
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));
  };
  return { product, setProduct, handleChange, errors, setErrors };
}
