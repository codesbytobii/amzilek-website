import { useEffect } from "react";
import { company } from "../data/site";

// Sets the browser tab title and meta description per page.
function Seo({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | ${company.name}` : `${company.name} | Agro Import, Export & Logistics`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) meta.setAttribute("content", description);
  }, [title, description]);
  return null;
}

export default Seo;
