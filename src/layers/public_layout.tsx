import { Outlet } from "react-router-dom";
import Footer from "../components/common/Footer/Footer";
import Header from "../components/common/Header/Header";

export default function Public_layout() {
  return (
    <>
      <Header />
      <main className="flex-1 wrapper overflow-y-auto scrollbar-none">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
