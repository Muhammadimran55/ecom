import { prisma } from '@/lib/prisma'
import ProductCard from '@/components/ProductCard'

export default async function Home() {
  const products = await prisma.product.findMany({
    orderBy: { id: 'desc' }
  })

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* HERO */}
      <section className="bg-gradient-to-r from-black to-gray-800 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">Shop Smart 🛒</h1>
        <p className="text-gray-300 mb-6">Best deals everyday</p>
      </section>

      {/* PRODUCTS */}
      <div className="p-6 grid md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}