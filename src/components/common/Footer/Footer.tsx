import { FooterLink } from "../../ui/common/Links";
import { Tab_bar } from "../../../data/MockData";

export default function Footer() {
  return (
    <footer className="wrapper flex items-center justify-between lg:justify-evenly gap-2 md:gap-40 md:px-20 py-5 bg-surface shadow-md rounded-md sticky bottom-0">
      {Tab_bar.map((elt, index) => (
        <FooterLink elt={elt} key={index} />
      ))}
    </footer>
  );
}
