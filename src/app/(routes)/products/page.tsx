"use client";

import React from "react";
import MainContainer from "@/app/_components/maincontainer/MainContainer";
import AnimatedList from "@/app/_components/table/AnimatedItem";

const ProductsModule = () => {
  const products = [
    { id: 1, name: "Coffee", price: 3.99, barcode: "123456789", stock: 10 },
    { id: 2, name: "Sandwich", price: 6.99, barcode: "987654321", stock: 5 },
    { id: 3, name: "Water", price: 1.99, barcode: "456789123", stock: 20 },
  ];

  const items = [
    "Item 1",
    "Item 2",
    "Item 3",
    "Item 4",
    "Item 5",
    "Item 6",
    "Item 7",
    "Item 8",
    "Item 9",
    "Item 10",
    "Item 1",
    "Item 2",
    "Item 3",
    "Item 4",
    "Item 5",
    "Item 6",
    "Item 7",
    "Item 8",
    "Item 9",
    "Item 10",
    "Item 11",
    "Item 12",
    "Item 13",
    "Item 14",
    "Item 15",
    "Item 16",
    "Item 17",
    "Item 18",
    "Item 19",
    "Item 20",
    "Item 21",
    "Item 22",
    "Item 23",
    "Item 24",
    "Item 25",
    "Item 26",
    "Item 27",
    "Item 28",
    "Item 29",
    "Item 30",
  ];

  const [showAddForm, setShowAddForm] = React.useState(false);

  const [productList, setProductList] = React.useState(products);

  function handleDeleteProduct(id: number): void {
    setProductList((prevList) =>
      prevList.filter((product) => product.id !== id)
    );
  }

  return (
    <MainContainer>
      <AnimatedList
        items={items}
        onItemSelect={(item, index) => console.log(item, index)}
        showGradients={true}
        enableArrowNavigation={true}
        displayScrollbar={true}
        className="bottom-0 w-full"
      />
    </MainContainer>
  );
};

export default ProductsModule;
