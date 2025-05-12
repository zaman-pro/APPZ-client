import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import StarRating from "../components/StarRating";
import formatNumber from "../utils/formatNumber";
import { Link } from "react-router";
import toast from "react-hot-toast";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(stored);
  }, []);

  const handleRemove = (id) => {
    const updated = wishlist.filter((item) => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));

    toast.error("Removed from wishlist");
  };

  return (
    <div className="mx-auto bg-white md:px-12 md:w-11/12 max-w-screen px-3 my-5">
      <h1 className="text-primary text-3xl font-semibold mb-6">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <p className="text-accent text-center">Your wishlist is empty.</p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {wishlist.map((app) => (
            <div
              key={app.id}
              className="rounded-xl shadow p-4 hover:shadow-md transition bg-accent/10 relative"
            >
              <button
                onClick={() => handleRemove(app.id)}
                className="absolute top-2 right-2 ml-auto text-sm font-semibold text-accent bg-white p-1.5 rounded-full hover:text-secondary"
                title="Remove from wishlist"
              >
                <IoMdClose size={20} />
              </button>
              <Link to={`/app/details/${app.id}`}>
                <img
                  src={app.banner}
                  alt={app.name}
                  className="w-full h-40 object-cover rounded-lg mb-4 hidden md:flex"
                />

                <div className="flex items-center gap-4">
                  <img
                    src={app.thumbnail}
                    alt={app.name}
                    className="w-16 h-16 rounded-xl shadow-md"
                  />
                  <div>
                    <h3 className="text-lg font-medium text-primary">
                      {app.name}
                    </h3>
                    <p className="text-sm text-accent">{app.developer}</p>
                    <StarRating rating={app.rating} />
                  </div>
                  {/* <p className="ml-auto text-sm text-accent font-semibold">
                    {formatNumber(app.downloads)}
                  </p> */}
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
