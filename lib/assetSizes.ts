/**
 * Intrinsic pixel dimensions of every cut-out, read from the files themselves.
 *
 * `next/image` needs these to reserve the right box before the image loads.
 * The layout sizes these by viewport height with `width: auto`, and `auto`
 * resolves against the intrinsic aspect ratio — so a wrong number here is a
 * visibly wrong width, not just a missing optimisation.
 *
 * Regenerate if the cut-out pipeline is re-run.
 */
export const ASSET_SIZES: Record<string, [number, number]> = {
  "/images/characters/bhide-idle.webp": [303, 971],
  "/images/characters/bhide-impressed.webp": [355, 964],
  "/images/characters/bhide-pointing.webp": [502, 959],
  "/images/characters/crowd.webp": [1498, 877],
  "/images/characters/jethalal-idle.webp": [400, 952],
  "/images/characters/jethalal-shocked.webp": [436, 947],
  "/images/characters/jethalal-talking.webp": [518, 948],
  "/images/characters/popatlal-asking.webp": [351, 951],
  "/images/characters/popatlal-shrug.webp": [514, 937],
  "/images/characters/popatlal-writing.webp": [342, 941],
  "/images/characters/tapusena-cheering.webp": [622, 611],
  "/images/characters/tapusena-lineup.webp": [568, 589],
  "/images/characters/tapusena-pointing.webp": [599, 568],
  "/images/characters/watchman-saluting.webp": [371, 906],
  "/images/characters/watchman-sleeping.webp": [462, 740],
  "/images/characters/watchman-waving.webp": [352, 898],
  "/images/props/boxes.webp": [723, 1024],
  "/images/props/chair.webp": [738, 1024],
  "/images/props/crate.webp": [960, 1024],
  "/images/props/cricket.webp": [452, 1024],
  "/images/props/fan.webp": [601, 1024],
  "/images/props/garland.webp": [341, 1024],
  "/images/props/laundry.webp": [1024, 534],
  "/images/props/plant.webp": [799, 1024],
  "/images/props/scooter.webp": [1024, 627],
  "/images/props/stool.webp": [788, 1024],
};

export function sizeOf(src: string): [number, number] {
  return ASSET_SIZES[src] ?? [800, 1000];
}
