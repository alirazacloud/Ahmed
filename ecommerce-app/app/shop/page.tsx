import { NextPage } from 'next';

const ShopPage: NextPage = () => {
  return (
    <div className="container mx-auto px-4">
      <h1 className="text-4xl font-bold text-center my-10">Shop</h1>
      <div className="flex">
        {/* Filters */}
        <div className="w-1/4">
          <h2 className="text-2xl font-bold mb-4">Filters</h2>
          {/* Filter options */}
        </div>
        {/* Product Grid */}
        <div className="w-3/4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product cards */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
