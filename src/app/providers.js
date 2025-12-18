'use client';

import { Toaster } from "react-hot-toast";

export default function Providers({ children }) {
  return (
    <>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#fdfdfdff",
            color: "#000000ff",
            borderRadius: "12px",
          },
        }}
      />
    </>
  );
}
