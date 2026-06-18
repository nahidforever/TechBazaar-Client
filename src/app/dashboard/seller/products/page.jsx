import AddProductModal from "@/components/seller/AddProductModal";
import { getProduct } from "@/lib/api/product";
import React from "react";
import ProductTable from "./ProductTable";

const SellerProductPage = async ({ searchParams }) => {
  const params = await searchParams;
  const products = await getProduct(params.page);

  return (
    <div>
      <div className="flex justify-between">
        <h1 className="text-3xl">Products</h1>
        <AddProductModal></AddProductModal>
      </div>
      <ProductTable productsData={products} />
    </div>
  );
};

export default SellerProductPage;
