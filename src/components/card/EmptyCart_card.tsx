import { NavLink } from "react-router-dom";

export default function EmptyCart_card() {
  return (
     <div className="flex-1 flex flex-col w-full items-center my-4">
      <h2 className="text-xl font-bold text-text-muted">Pas de produits dans votre panier</h2>
      <NavLink
        to={"/"}
        className="text-secondary font-semibold hover:font-black hover:underline"
      >
        Ajouter un ?
      </NavLink>
    </div>
  )
}
