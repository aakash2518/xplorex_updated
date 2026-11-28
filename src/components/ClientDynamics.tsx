"use client";

import dynamic from "next/dynamic";

const FloatingButtons = dynamic(() => import("@/components/FloatingButtons"), { 
  ssr: false,
  loading: () => null 
});


export default function ClientDynamics() {
  return (
    <>
      <FloatingButtons />
    </>
  );
}
