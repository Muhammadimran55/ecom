import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  const body = await req.json()

  await prisma.product.create({
    data: {
      name: body.name,
      price: body.price,
      image: body.image, // base64 store ho raha hai
    },
  })

  return Response.json({ success: true })
}