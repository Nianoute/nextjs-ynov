import Image from "next/image";
import Link from "next/link";
import MaterialIcon from "@/composants/ui/MaterialIcon";

export default function SiteHeader() {
  return (
    <header>
      <Link href="/" aria-label="Accueil">
        <Image
          src="/logo.svg"
          alt="Logo .cow"
          width={112}
          height={30}
          priority
        />
      </Link>
      <nav aria-label="Navigation principale">
        <Link href="/websites">Sites web</Link>
        <Link href="/search" aria-label="Rechercher">
          <MaterialIcon name="search" />
          <span>Rechercher</span>
        </Link>
        <Link href="/pins" aria-label="Favoris">
          <MaterialIcon name="favorite" filled />
          <span>Favoris</span>
        </Link>
        <Link href="/contact" aria-label="Contact">
          <MaterialIcon name="mail" />
          <span>Contact</span>
        </Link>
      </nav>
    </header>
  );
}
