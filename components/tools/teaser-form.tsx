"use client";

import { useRef, useState, type DragEvent } from "react";
import { LeadCapture, fieldClass } from "@/components/lead-capture";
import { ShaderFrame } from "@/components/shader-frame";
import { teaser } from "@/lib/site";

const sells = ["Instagram or TikTok shop", "My own website", "Amazon or a marketplace", "Retail stores", "Not selling yet"];

/** Shrinks a photo in the browser so it travels as a small JPEG. */
async function shrink(file: File, max = 1400): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = url;
    });
    const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function TeaserForm() {
  const [photo, setPhoto] = useState("");
  const [fileName, setFileName] = useState("");
  const [drag, setDrag] = useState(false);
  const [product, setProduct] = useState("");
  const [site, setSite] = useState("");
  const [where, setWhere] = useState("");
  const [vibe, setVibe] = useState("");
  const [photoError, setPhotoError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  async function take(file?: File | null) {
    if (!file) return;
    if (!file.type.startsWith("image/")) return setPhotoError("That file isn't an image. A JPG or PNG works best.");
    if (file.size > 15 * 1024 * 1024) return setPhotoError("That photo is over 15 MB. Try a smaller one.");
    setPhotoError("");
    try {
      setPhoto(await shrink(file));
      setFileName(file.name);
    } catch {
      setPhotoError("We couldn't read that photo. Try another one.");
    }
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    take(e.dataTransfer.files?.[0]);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <button
          type="button"
          onClick={() => input.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={onDrop}
          data-drag={drag || undefined}
          data-has={photo ? "" : undefined}
          className="dropzone relative block aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-dashed border-line-strong text-left"
        >
          {photo ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo} alt="Your product" className="teaser-photo absolute inset-0 size-full object-cover" />
              <span className="film-gate" aria-hidden />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16 text-sm">
                <span className="truncate">{fileName}</span>
                <span className="shrink-0 underline underline-offset-4">Change photo</span>
              </span>
            </>
          ) : (
            <>
              <ShaderFrame scene="orb" className="absolute inset-0" />
              <span className="absolute inset-0 grid place-items-center p-8 text-center">
                <span>
                  <span className="mx-auto grid size-16 place-items-center rounded-full border border-ink/40 bg-black/30 backdrop-blur">
                    <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
                      <path d="M12 16V5m0 0l-4.5 4.5M12 5l4.5 4.5M5 19h14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="mt-5 block font-display text-title">Drop your product photo</span>
                  <span className="mt-2 block text-sm text-ink/70">or tap to choose one. A clear shot on a plain background is perfect.</span>
                </span>
              </span>
            </>
          )}
        </button>
        <input ref={input} type="file" accept="image/*" className="sr-only" onChange={(e) => take(e.target.files?.[0])} aria-label="Product photo" />
        {photoError && (
          <p role="alert" className="mt-3 text-sm text-amber-text">
            {photoError}
          </p>
        )}
      </div>

      <div className="lg:col-span-7">
        <div className="grid gap-3">
          <label className="block">
            <span className="sr-only">What&apos;s the product?</span>
            <input className={fieldClass} placeholder="What's the product? e.g. a ceramic pour-over coffee set" value={product} onChange={(e) => setProduct(e.target.value)} maxLength={160} />
          </label>
          <label className="block">
            <span className="sr-only">Website or shop link</span>
            <input className={fieldClass} placeholder="Website or shop link" inputMode="url" value={site} onChange={(e) => setSite(e.target.value)} maxLength={200} />
          </label>
          <label className="block">
            <span className="sr-only">Any idea for the clip?</span>
            <input className={fieldClass} placeholder="Any idea for the clip? (optional) e.g. on a misty mountain at sunrise" value={vibe} onChange={(e) => setVibe(e.target.value)} maxLength={200} />
          </label>
        </div>
        <fieldset className="mt-7">
          <legend className="font-brand text-label uppercase text-ink-muted">Where do you sell it?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {sells.map((s) => (
              <button key={s} type="button" className="chip" data-on={where === s || undefined} onClick={() => setWhere(where === s ? "" : s)}>
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        <LeadCapture
          source="teaser"
          company
          photo={photo || undefined}
          className="mt-9"
          cta="Request my free teaser"
          validate={() => (!photo ? "Add a product photo first, so we have something to film." : product.trim().length < 3 ? "Tell us what the product is." : undefined)}
          summary={() =>
            [
              "FREE TEASER REQUEST",
              `Product: ${product.trim()}`,
              site.trim() && `Link: ${site.trim()}`,
              where && `Sells on: ${where}`,
              vibe.trim() && `Idea: ${vibe.trim()}`,
              `Photo: ${photo ? "attached" : "none"}`,
            ]
              .filter(Boolean)
              .join("\n")
          }
          doneTitle="Request received."
          doneLine={`If your product is a fit for this week's ${teaser.perWeek} slots, your ${teaser.clipSeconds}-second clip arrives within ${teaser.turnaround}.`}
        />
      </div>
    </div>
  );
}
