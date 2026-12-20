/* Years Deep prompt templates. Each one picks the model that suits the job and
   loads a full prompt with [brackets] for the parts that change per drop, so a
   new piece of content is: pick a template, attach the product, fill the
   brackets, generate. Edit this list to add or change templates. */

export type BrandTemplate = {
  id: string;
  label: string;
  /** Catalog id of the model the template is written for. */
  model: string;
  /** What to attach before generating, shown as the chip's tooltip. */
  attach: string;
  prompt: string;
};

export const BRAND_TEMPLATES: BrandTemplate[] = [
  {
    id: "lookbook",
    label: "Lookbook still",
    model: "flux-2",
    attach: "Attach your product photo as a reference",
    prompt:
      "Model wearing the Years Deep [hoodie] from the reference, [rainy London rooftop at dusk], premium streetwear editorial, 35mm film grain, muted tones, garment details sharp, 4:5",
  },
  {
    id: "flatlay",
    label: "Flat lay",
    model: "flux-2",
    attach: "Attach a product photo as the reference",
    prompt:
      "Top-down flat lay of the Years Deep [tracksuit] from the reference on [raw concrete], soft overhead light, clean shadows, minimal styling, premium catalogue look",
  },
  {
    id: "poster",
    label: "Drop poster",
    model: "ideogram-4",
    attach: "No attachment needed",
    prompt:
      "Minimal black streetwear drop poster, bold condensed type reading \"YEARS DEEP — [DROP NAME]\", small line \"The vault doesn't open for everyone\", release date \"[DATE]\" bottom right, film grain, monochrome with sand accent",
  },
  {
    id: "reel",
    label: "Product reel",
    model: "kling-3-std",
    attach: "Attach a lookbook still as the start frame",
    prompt:
      "Slow push-in as the model turns to camera and pulls up the hood, wind moving the fabric, handheld feel, moody evening light, 9:16",
  },
  {
    id: "swap",
    label: "Outfit swap",
    model: "kling-3-std",
    attach: "Attach outfit 1 as the start frame and outfit 2 as the end frame",
    prompt:
      "Same model, same spot: a quick spin and the [hoodie] becomes the [jacket], seamless transition, street at night, steady camera, 9:16",
  },
  {
    id: "motion",
    label: "Copy a move",
    model: "kling-3-motion-std",
    attach: "Attach a lookbook still and a short reference video of the movement",
    prompt: "The model in Years Deep performs the movement from the reference video, outfit unchanged",
  },
];
