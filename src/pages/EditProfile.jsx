import React from "react";

const EditProfile = () => {
  const handleUpdateProfile = () => {};
  return (
    <div className="flex justify-center items-center min-h-screen p-2">
      <div className="card w-full max-w-sm shrink-0 py-5 border-2 border-secondary/30 rounded-xl">
        <h1 className="text-3xl font-bold text-center">
          <span className=" text-secondary">Profile</span> Update
        </h1>
        <form onSubmit={handleUpdateProfile} className="card-body">
          <fieldset className="fieldset">
            {/* name */}
            <label className="label font-semibold">Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Enter your name"
              required
            />
            {/* {nameError && <p className="text-xs text-error">{nameError}</p>} */}

            {/* Photo URL */}
            <label className="label font-semibold">Photo URL</label>
            <input
              name="photo"
              type="text"
              className="input"
              placeholder="New photo url"
              required
            />

            {/* {error && <p className="text-secondary text-sm">{error}</p>} */}

            <button
              type="submit"
              className="btn mt-4 bg-secondary/90 text-white"
            >
              Save
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
