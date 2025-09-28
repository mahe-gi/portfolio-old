import Link from "next/link";

const Logo = () => {
  return (
    <Link 
      href="/" 
      className="flex items-center space-x-3 group transition-transform duration-200 hover:scale-105"
    >
      <div className="flex items-center">
        {/* Icon */}
        <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mr-3 group-hover:shadow-lg transition-shadow duration-200">
          <span className="text-white font-bold text-base">M</span>
        </div>
        
        {/* Brand Text */}
        <div className="flex items-baseline">
          <span className="text-xl font-bold text-blue-700">
            tech
          </span>
          <span className="text-xl font-bold text-blue-900 ml-0.5">
            withmahe
          </span>
        </div>
      </div>
    </Link>
  );
};

export default Logo;
