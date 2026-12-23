import fs from "node:fs";
import path from "node:path";

let cachedSprite: string | null = null;

function getSpriteMarkup(): string {
  if (cachedSprite !== null) return cachedSprite;
  const spritePath = path.join(process.cwd(), "public", "icons", "rf-nautico.svg");
  const raw = fs.readFileSync(spritePath, "utf8");
  // Injeta inline com 0x0 visual (nunca display:none, para <use href="#rf-..."> renderizar em 100% dos browsers)
  cachedSprite = raw.replace(
    "<svg xmlns=\"http://www.w3.org/2000/svg\">",
    '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none">'
  );
  return cachedSprite;
}

export function NauticalSprite() {
  return <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: getSpriteMarkup() }} />;
}
