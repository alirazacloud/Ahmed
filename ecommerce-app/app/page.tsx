import { NextPage } from 'next';

const HomePage: NextPage = () => {
  return (
    <div className="container mx-auto px-4">
      <h1 className="text-4xl font-bold text-center my-10">Welcome to Our Store</h1>
      {/* Hero Banner */}
      <div className="bg-gray-200 h-96 mb-10"></div>
      {/* Featured Categories */}
      <h2 className="text-3xl font-bold text-center my-10">Featured Categories</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-gray-200 h-64"></div>
        <div className="bg-gray-200 h-64"></div>
        <div className="bg-gray-200 h-64"></div>
      </div>
      {/* Bestsellers Carousel */}
      <h2 className="text-3xl font-bold text-center my-10">Bestsellers</h2>
      <div className="bg-gray-200 h-96 mb-10"></div>
      {/* Newsletter Signup */}
      <div className="bg-gray-200 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
        <p className="mb-8">Get the latest updates on new products and upcoming sales</p>
        <input type="email" placeholder="Enter your email" className="p-4 w-1/2" />
        <button className="bg-black text-white p-4">Subscribe</button>
      </div>
    </div>
  );
};

export default HomePage;
