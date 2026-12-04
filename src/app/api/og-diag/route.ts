// TEMPORARY diagnostic (remove after use): which image engine the server has. No data, no secrets.
export const dynamic = "force-dynamic";

export async function GET() {
  const out: Record<string, unknown> = {};
  try {
    const sharp = (await import("sharp")).default;
    out.versions = sharp.versions;
    out.svgInput = Boolean((sharp.format as unknown as Record<string, { input?: { buffer?: boolean } }>).svg?.input?.buffer);
    out.jpegInput = Boolean((sharp.format as unknown as Record<string, { input?: { buffer?: boolean } }>).jpeg?.input?.buffer);
    try {
      const png = await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8" fill="red"/></svg>')).png().toBuffer();
      out.svgRender = png.length;
    } catch (e) {
      out.svgRender = e instanceof Error ? e.message : String(e);
    }
  } catch (e) {
    out.sharp = e instanceof Error ? e.message : String(e);
  }
  out.node = process.version;
  out.arch = `${process.platform}-${process.arch}`;
  return Response.json(out);
}
