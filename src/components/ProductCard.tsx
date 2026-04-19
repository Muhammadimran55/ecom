export default function ProductCard({ product }: any) {
  return (
    <div className="bg-white rounded-xl shadow p-4 hover:scale-105 transition">
      <img src={product.image} className="h-48 w-full object-cover rounded-lg" />
      <h2 className="mt-2 font-bold">{product.name}</h2>
      <p className="text-gray-600">${product.price}</p>
    </div>
  )
}