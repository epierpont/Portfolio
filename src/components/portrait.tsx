import Image from "next/image";
import photo from "@/assets/eric.jpg";

/**
 * Hero portrait. Shows as a slate/harbor-blue duotone while the pipeline
 * intro runs (<html data-intro>), then fades to full colour when the deploy
 * goes live. With JS off or reduced motion it's simply in colour.
 */
export function Portrait() {
  return (
    <div className="portrait relative size-24 shrink-0 overflow-hidden rounded-xl border border-border bg-surface sm:size-32">
      <Image
        src={photo}
        alt="Eric Pierpont, laughing, in a bike helmet and mirrored sunglasses"
        sizes="(min-width: 640px) 128px, 96px"
        loading="eager"
        placeholder="blur"
        className="portrait-img size-full object-cover"
      />
      {/* Duotone layers: dark tones → slate, light tones → harbor blue. */}
      <span aria-hidden="true" className="portrait-tone absolute inset-0 bg-bg mix-blend-lighten" />
      <span aria-hidden="true" className="portrait-tone absolute inset-0 bg-accent-2 mix-blend-multiply" />
    </div>
  );
}
