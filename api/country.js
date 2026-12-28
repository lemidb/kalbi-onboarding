// The visitor's country as Vercel sees it, such as { "country": "ET" }. Only used to pick a currency.
export function GET(request) {
  return Response.json(
    { country: request.headers.get("x-vercel-ip-country") ?? "" },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
