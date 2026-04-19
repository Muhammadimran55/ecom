'use client'

import { useState } from 'react'

export default function Admin() {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [image, setImage] = useState<string | null>(null)

  // 📸 Convert image to base64
  const handleImage = (e: any) => {
    const file = e.target.files[0]

    const reader = new FileReader()
    reader.onload = () => {
      setImage(reader.result as string)
    }

    if (file) {
      reader.readAsDataURL(file)
    }
  }

  const addProduct = async () => {
    await fetch('/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        price: Number(price),
        image,
      }),
    })

    alert('Product Added ✅')
  }

  return (
    <div className="p-6 max-w-md mx-auto">

      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* NAME */}
      <input
        placeholder="Product Name"
        onChange={(e) => setName(e.target.value)}
        className="border p-2 w-full mb-3"
      />

      {/* PRICE */}
      <input
        placeholder="Price"
        type="number"
        onChange={(e) => setPrice(e.target.value)}
        className="border p-2 w-full mb-3"
      />

      {/* IMAGE UPLOAD */}
      <input
        type="file"
        accept="image/*"
        onChange={handleImage}
        className="border p-2 w-full mb-3"
      />

      {/* PREVIEW */}
      {image && (
        <img
          src={image}
          className="h-40 w-full object-cover mb-3 rounded"
        />
      )}

      {/* BUTTON */}
      <button
        onClick={addProduct}
        className="bg-black text-white px-4 py-2 w-full"
      >
        Add Product
      </button>
    </div>
  )
}