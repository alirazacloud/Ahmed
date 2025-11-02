import { NextPage } from 'next';

const ProductDetailPage: NextPage = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="flex">
        {/* Image Gallery */}
        <div className="w-1/2">
          <div className="bg-gray-200 h-96"></div>
        </div>
        {/* Product Info */}
        <div className="w-1/2 pl-10">
          <h1 className="text-4xl font-bold mb-4">Product Name</h1>
          <p className="text-2xl mb-4">$99.99</p>
          <p className="mb-4">Product description...</p>
          {/* Size Chart, Add to Cart, Buy Now */}
        </div>
      </div>
      {/* Reviews and Related Items */}
    </div>
  );
};

export default ProductDetailPage;
