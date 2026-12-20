import { usePageMeta } from "../hooks/usePageMeta";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ButtonLink } from "../components/ui/Button";

export default function NotFoundPage({ what = "page" }: { what?: string }) {
  usePageMeta("Not found");
  return (
    <div className="container" style={{ paddingTop: "clamp(3rem, 2rem + 4vw, 6rem)" }}>
      <SectionHeading
        level={1}
        eyebrow="Error 404 — File not found"
        title={`This ${what} doesn’t exist.`}
        intro="It may have moved when the portfolio was redesigned. Every case study is listed on the Work page."
      />
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <ButtonLink to="/portfolio" icon="arrow-right">
          Browse all work
        </ButtonLink>
        <ButtonLink to="/" variant="secondary">
          Home
        </ButtonLink>
      </div>
    </div>
  );
}
