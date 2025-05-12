import React, { useEffect, useState, useContext } from "react";
import { useLoaderData, useParams, Navigate } from "react-router";
import { IoMdBookmark, IoMdShare, IoMdStar } from "react-icons/io";
import formatNumber from "../utils/formatNumber";
import useTitle from "../utils/useTitle";
import { AuthContext } from "../provider/AuthProvider";
import StarRating from "../components/StarRating";
import toast from "react-hot-toast";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";

const AppDetails = () => {
  const appsData = useLoaderData();
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [app, setApp] = useState({});
  const [isInstalled, setIsInstalled] = useState(false);
  const [everInstalled, setEverInstalled] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(1);
  const [inWishlist, setInWishlist] = useState(false);

  useTitle(`${app.name} - APPZ`);

  useEffect(() => {
    const appDetails = appsData.find((app) => app.id == id);
    setApp(appDetails || {});
  }, [id, appsData]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("wishlist")) || [];
    setInWishlist(stored.some((item) => item.id == id));
  }, [id]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleInstall = () => {
    const nextState = !isInstalled;
    setIsInstalled(nextState);
    if (nextState) setEverInstalled(true);
  };

  const handleWishlist = () => {
    const stored = JSON.parse(localStorage.getItem("wishlist")) || [];
    if (inWishlist) {
      const updated = stored.filter((item) => item.id !== app.id);
      localStorage.setItem("wishlist", JSON.stringify(updated));
      setInWishlist(false);
      toast.error("Removed from wishlist");
    } else {
      const updated = [...stored, app];
      localStorage.setItem("wishlist", JSON.stringify(updated));
      setInWishlist(true);
      toast.success("Added to wishlist");
    }
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!everInstalled) return;

    const newReview = {
      author: user.displayName || "Anonymous",
      comment: reviewText,
      rating: reviewRating,
    };
    setReviews((prev) => [newReview, ...prev]);

    setReviewText("");
    setReviewRating(1);
  };

  return (
    <div className="mx-auto bg-white md:px-12 md:w-11/12 max-w-screen px-3 my-5">
      {/* banner */}
      <div className="md:hidden">
        <img
          className="w-full h-40 object-cover rounded-lg"
          src={app.banner}
          alt={app.name}
        />
      </div>

      <div className="md:flex gap-5 md:flex-row-reverse md:justify-between md:items-start mt-3">
        <img
          src={app.thumbnail}
          alt={app.name}
          className="w-16 h-16 md:w-44 lg:w-61 lg:h-61 md:h-44 rounded-xl shadow-lg/20 hidden md:block"
        />

        <div className="flex flex-col">
          {/* title & developer */}
          <div className="flex gap-6">
            <img
              src={app.thumbnail}
              alt={app.name}
              className="w-18 h-18 rounded-xl shadow-lg/20 md:hidden"
            />
            <div>
              <h1 className="text-primary text-2xl md:text-4xl lg:text-6xl font-medium">
                {app.name}
              </h1>
              <p className="text-secondary/90 text-sm font-medium md:mt-8">
                {app.developer}
              </p>
              <p className="text-accent text-xs">In-app purchases</p>
            </div>
          </div>

          {/* stats */}
          <div className="flex gap-6 py-3 mt-4 mb-6 text-sm text-accent md:justify-start justify-center">
            <div className="flex flex-col items-center gap-1">
              <p className="text-primary font-medium flex items-center">
                {app.rating}
                <IoMdStar className="ml-1 text-yellow-500" />
              </p>
              <p className="text-accent text-xs flex flex-col items-center">
                ({reviews.length + (app.reviews?.length || 0)})
              </p>
            </div>
            <div className="divider divider-horizontal m-0" />
            <div className="flex flex-col items-center gap-1">
              <p className="text-primary font-medium">
                {formatNumber(app.downloads)}+
              </p>
              <p className="text-accent text-xs">Downloads</p>
            </div>
            <div className="divider divider-horizontal m-0" />
            <div className="flex flex-col items-center gap-1">
              <p className="text-primary font-medium">{app.category}</p>
              <p className="text-accent text-xs flex items-center gap-1">
                Category
              </p>
            </div>
          </div>

          {/* install / uninstall */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-2 md:max-w-xs">
            <button
              onClick={handleInstall}
              className="bg-secondary hover:bg-[#e34216] text-white px-6 py-2 font-medium w-full rounded-full md:rounded-lg"
            >
              {isInstalled ? "Uninstall" : "Install"}
            </button>

            {isInstalled ? (
              <button className="text-secondary/90 hover:underline text-sm md:p-3 flex gap-1 items-center">
                <IoMdShare size={24} /> <span className="md:hidden">Share</span>
              </button>
            ) : (
              <button
                onClick={handleWishlist}
                className="text-secondary/90 hover:underline text-sm md:p-3 flex gap-1 items-center"
              >
                {inWishlist ? (
                  <FaBookmark size={24} />
                ) : (
                  <FaRegBookmark size={24} />
                )}
                <span className="md:hidden">
                  {inWishlist ? "Wishlisted" : "Wishlist"}
                </span>
              </button>
            )}
          </div>

          {/* description & features */}
          <div className="mt-5">
            <h3 className="text-lg font-medium text-primary">Description</h3>
            <p className="mt-5 text-sm text-accent">{app.description}</p>
            <h3 className="text-lg font-medium mt-5 text-primary">Features</h3>
            <ul className="list-disc list-inside mt-5 text-sm text-accent">
              {app.features?.map((f, idx) => (
                <li key={idx}>{f}</li>
              ))}
            </ul>
          </div>

          {/* review submission */}
          <div className="mt-5 border-t pt-5 border-accent/20">
            <h3 className="text-lg font-medium text-primary">
              Submit a Review
            </h3>
            <form onSubmit={handleSubmitReview} className="space-y-5 mt-5">
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Write your review..."
                className="w-full border border-secondary/30 rounded p-2"
                rows={4}
                required
                disabled={!everInstalled}
              />
              <div className="flex flex-col gap-2">
                <span className="font-medium text-primary">Rating:</span>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <label key={n} className="flex flex-col items-center gap-1">
                      <span className="text-sm text-primary">{n}</span>
                      <input
                        type="radio"
                        name="rating"
                        value={n}
                        checked={reviewRating === n}
                        disabled={!everInstalled}
                        onChange={() => setReviewRating(n)}
                        className="radio radio-secondary"
                      />
                    </label>
                  ))}
                </div>
              </div>
              {!everInstalled && (
                <p className="text-red-500 text-sm">
                  You must install the app before submitting a review.
                </p>
              )}
              <button
                type="submit"
                className="bg-secondary text-white px-4 py-2 rounded disabled:opacity-50"
                disabled={!everInstalled}
              >
                Submit Review
              </button>
            </form>

            {/* reviews list */}
            <div className="mt-5">
              <h3 className="text-lg font-medium text-primary">Reviews</h3>
              <ul className="space-y-4 mt-4">
                {reviews.map((r, i) => (
                  <li
                    key={i}
                    className="border border-secondary p-4 rounded-lg"
                  >
                    <p className="font-medium">{r.author}</p>
                    <div className="flex items-center gap-1">
                      <StarRating rating={r.rating} />
                    </div>
                    <p className="mt-2 text-accent">{r.comment}</p>
                  </li>
                ))}
                {app.reviews?.map((r, i) => (
                  <li
                    key={`app-${i}`}
                    className="border border-secondary/30 p-4 rounded-lg"
                  >
                    <p className="font-medium">{r.user || "User"}</p>
                    <div className="flex items-center gap-1">
                      <StarRating rating={r.rating} />
                    </div>
                    <p className="mt-2 text-accent">{r.comment}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
