import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

const Product = () => {
  const params = useParams<{ productId: string }>();

  const fetchProduct = async () => {
    const response = await fetch(
      `https://dummyjson.com/products/${params.productId}`
    );
    const data = await response.json();

    return data;
  };

  const {
    data: product,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["product", params.productId],
    queryFn: fetchProduct,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error fetching product</div>;

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gradient-to-br from-white to-gray-50">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image and Gallery Section */}
        <div className="space-y-6">
          <img
            src={product.thumbnail}
            alt={product.name}
            className="w-full aspect-square object-cover rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
          />
          <div className="grid grid-cols-4 gap-4">
            {product.images.slice(0, 4).map((image: string, index: number) => (
              <img
                key={index}
                src={image}
                alt={`${product.name} ${index + 1}`}
                className="aspect-square object-cover rounded-lg shadow hover:opacity-75 transition-opacity cursor-pointer"
              />
            ))}
          </div>
        </div>

        {/* Product Details Section */}
        <div className="space-y-8">
          <div>
            <p className="text-indigo-600 font-medium">{product.category}</p>
            <h1 className="text-4xl font-bold mt-2 text-gray-900">
              {product.name}
            </h1>
            <div className="flex items-center gap-4 mt-4">
              <p className="text-3xl font-bold text-gray-900">
                ${product.price}
              </p>
              {product.discountPercentage > 0 && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  -{product.discountPercentage}% OFF
                </span>
              )}
            </div>
          </div>

          <p className="text-lg text-gray-600 leading-relaxed">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-y-4">
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Brand:</span>
              <span className="font-medium text-gray-900">{product.brand}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Rating:</span>
              <span className="font-medium text-gray-900">
                {product.rating} ⭐
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Stock:</span>
              <span
                className={`font-medium ${
                  product.stock > 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-600">SKU:</span>
              <span className="font-medium text-gray-900">{product.sku}</span>
            </div>
          </div>

          {/* Shipping and Returns Section */}
          <div className="space-y-4 border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold">Shipping & Returns</h3>
            <div className="bg-gray-50 rounded-xl p-4 space-y-2">
              <p className="text-sm text-gray-600">
                {product.shippingInformation}
              </p>
              <p className="text-sm text-gray-600">{product.returnPolicy}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {product.reviews.map((review: Review, index: number) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="text-indigo-600 font-medium">
                    {review.reviewerName.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {review.reviewerName}
                  </p>
                  <p className="text-sm text-gray-500">
                    {new Date(review.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center mb-2">
                {"⭐".repeat(review.rating)}
              </div>
              <p className="text-gray-600">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Information */}
      <div className="mt-16 grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold mb-4">Product Specifications</h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <p className="text-gray-600">Weight</p>
              <p className="font-medium">{product.weight}g</p>
              <p className="text-gray-600">Dimensions</p>
              <p className="font-medium">
                {product.dimensions.width} x {product.dimensions.height} x{" "}
                {product.dimensions.depth} mm
              </p>
              <p className="text-gray-600">Min Order Quantity</p>
              <p className="font-medium">{product.minimumOrderQuantity}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold mb-4">Product Information</h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <p className="text-gray-600">Created</p>
              <p className="font-medium">
                {new Date(product.meta.createdAt).toLocaleDateString()}
              </p>
              <p className="text-gray-600">Last Updated</p>
              <p className="font-medium">
                {new Date(product.meta.updatedAt).toLocaleDateString()}
              </p>
              <p className="text-gray-600">Barcode</p>
              <p className="font-medium">{product.meta.barcode}</p>
              <p className="text-gray-600">QR Code</p>
              <a
                href={product.meta.qrCode}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-700 font-medium"
              >
                View QR Code
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
