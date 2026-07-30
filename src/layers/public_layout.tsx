import { Outlet } from "react-router-dom";
import Footer from "../components/common/Footer/Footer";
import Header from "../components/common/Header/Header";
import { useState } from "react";
import type { ContextType } from "../types/type";

export default function Public_layout() {
  // ! State
  const [Cart, setCart] = useState<ContextType>();
  // ! Render
  return (
    <>
      <Header Cart={Cart} />
      <main className="flex-1 wrapper overflow-y-auto scrollbar-none">
        <Outlet context={[Cart, setCart]} />
      </main>
      <Footer />
    </>
  );
}
