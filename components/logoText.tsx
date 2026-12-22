import { Trocchi } from "next/font/google";
import Link from "next/link";

const trocchi = Trocchi({
  subsets: ["latin"],
  weight: ["400"],
});

function LogoText() {
  return (
    <div className={trocchi.className}>
      <Link href="/">
        <span className="text-xl font-black tracking-tight text-foreground cursor-pointer hover:underline">
          prtk
        </span>
      </Link>
    </div>
  );
}

export default LogoText;