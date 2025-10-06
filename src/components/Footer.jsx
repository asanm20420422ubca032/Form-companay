const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">GreenFarm</h3>
            <p className="text-gray-300">
              Sustainable farming practices for a healthier tomorrow.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/about" className="hover:text-white">About</a></li>
              <li><a href="/products" className="hover:text-white">Products</a></li>
              <li><a href="/contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white">Organic Vegetables</a></li>
              <li><a href="#" className="hover:text-white">Fresh Fruits</a></li>
              <li><a href="#" className="hover:text-white">Dairy Products</a></li>
              <li><a href="#" className="hover:text-white">Grains</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-300">
              <li>123 Farm Road</li>
              <li>Countryside, CS 12345</li>
              <li>info@greenfarm.com</li>
              <li>(555) 123-4567</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-300">
          <p>&copy; 2024 GreenFarm. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer