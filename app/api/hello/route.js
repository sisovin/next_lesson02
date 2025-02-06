export async function GET(request) {
  return new Response("Hello from Next.js API!", {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
