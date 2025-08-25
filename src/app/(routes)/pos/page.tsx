"use client";
import { BarcodeScanner } from "react-barcode-scanner";
import "react-barcode-scanner/polyfill";

import MainContainer from "@/app/_components/maincontainer/MainContainer";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  barcode: string;
}

interface CartItem extends Product {
  quantity: number;
}

const POSModule = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [scannerActive, setScannerActive] = useState<boolean>(false);

  const products = [
    { id: 1, name: "Coffee", price: 3.99, barcode: "123456789" },
    { id: 2, name: "Sandwich", price: 6.99, barcode: "987654321" },
    { id: 3, name: "Water", price: 1.99, barcode: "456789123" },
  ];

  const addToCart = (product: Product): void => {
    setCart((prev: CartItem[]): CartItem[] => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Calculate totals
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  return (
    <MainContainer>
      <div className="min-h-screen bg-gray-100 font-inter">
        {/* Header */}
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">MyPOS</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Cashier: John Doe</span>
            <button className="text-blue-600 hover:underline">Logout</button>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row p-4 gap-4">
          {/* Barcode Scanner */}
          <div className="md:w-1/4 bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">Scan Barcode</h2>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded mb-2 w-full"
              onClick={() => setScannerActive(!scannerActive)}
            >
              {scannerActive ? "Stop Scanner" : "Start Scanner"}
            </button>
            {scannerActive && (
              <div>this is where the container for scanner</div>
            )}
          </div>

          {/* Product Grid */}
          <div className="md:w-2/4 bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {products.map((product) => (
                <button
                  key={product.id}
                  className="bg-blue-100 p-4 rounded hover:bg-blue-200 transition"
                  onClick={() => addToCart(product)}
                >
                  <h3 className="font-medium">{product.name}</h3>
                  <p className="text-gray-600">${product.price.toFixed(2)}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Cart */}
          <div className="md:w-1/4 bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">Cart</h2>
            {cart.length === 0 ? (
              <p className="text-gray-500">Cart is empty</p>
            ) : (
              <ul className="space-y-2">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="flex justify-between items-center"
                  >
                    <div>
                      <p>
                        {item.name} x {item.quantity}
                      </p>
                      <p className="text-gray-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <button
                      className="text-red-500 hover:text-red-700"
                      // onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <hr className="my-4" />
            <div className="space-y-2">
              <p>Subtotal: ${subtotal.toFixed(2)}</p>
              <p>Tax (10%): ${tax.toFixed(2)}</p>
              <p className="text-xl font-bold">Total: ${total.toFixed(2)}</p>
            </div>
            <div className="mt-4 flex space-x-2">
              <button className="bg-green-500 text-white px-4 py-2 rounded w-full">
                Pay Cash
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
                Pay Card
              </button>
            </div>
            <button
              className="bg-red-500 text-white px-4 py-2 rounded w-full mt-2"
              onClick={() => setCart([])}
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </MainContainer>
  );
};

export default POSModule;
