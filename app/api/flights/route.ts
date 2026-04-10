import prisma from "@/lib/prisma";

export async function GET() {
  const flights = await prisma.flight.findMany();
  return Response.json(flights);
}
