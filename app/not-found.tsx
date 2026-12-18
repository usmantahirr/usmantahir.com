import Link from "next/link";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <main className="paper missing">
        <div>
          <p className="studio-label">404</p>
          <h1 className="disp">I can’t find <span className="hili hili-load">that page.</span></h1>
          <div className="studio-actions">
            <Link href="/"><span aria-hidden="true">←</span> Back home</Link>
            <Link href="/writing">All writing <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
