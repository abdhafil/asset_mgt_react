import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAsset,
  addAsset,
  assetToggle,
  assetDelete,
} from "../redux/slices/assetSlice";
import { fetchActiveCategory } from "../redux/slices/categotySlice";

function Home() {
  const dispatch = useDispatch();

  // Get assets from Redux
  const { item, loading, error } = useSelector((state) => state.assets);
  const { categories } = useSelector((state) => state.category);

  useEffect(() => {
    dispatch(fetchAsset());
    dispatch(fetchActiveCategory());
  }, [dispatch]);

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("location", location);
    formData.append("description", description);
    formData.append("categoryId", category);
    formData.append("image", image);

    try {
      await dispatch(addAsset(formData)).unwrap(); // wait for upload

      alert("Asset Added Successfully!"); // now alert works
      window.location.reload(); // then refresh
    } catch (error) {
      console.error(error);
      alert("Failed to add asset");
    }
  };

  const saveToggle = async (id) => {
    try {
      await dispatch(assetToggle(id)).unwrap();
      alert("Asset Saved Successfully!");
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Failed to save asset");
    }
  };

  const deleteAsset = async (id) => {
    try {
      await dispatch(assetDelete(id)).unwrap();
      alert("Asset Deleted Successfully!");
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Failed to delete asset");
    }
  };

  if (loading) return <h2>Loading assets...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <>
      <div className="container px-4" style={{ marginTop: "20px" }}>
        <div className="row justify-content-start g-4">
          {item?.map((asset) => (
            <div
              className="col-6 col-sm-4 col-md-3 d-flex justify-content-center"
              key={asset.id}
            >
              <div
                className="card shadow-sm rounded-4"
                style={{ width: "240px" }}
              >
                <div className="ratio ratio-1x1">
                  <img
                    src={`http://localhost:5000${asset.imageUrl}`}
                    alt={asset.name}
                    className="img-fluid rounded-top"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                <div className="d-flex justify-content-between card-body text-center">
                  <i
                    className={
                      asset.isSaved
                        ? "bi bi-bookmark"
                        : "bi bi-bookmark-fill text-danger"
                    }
                    onClick={() => saveToggle(asset.id)}
                  ></i>
                  <h5 className="card-title fw-semibold">{asset.name}</h5>
                  <i
                    className="bi bi-trash-fill text-danger"
                    onClick={() => deleteAsset(asset.id)}
                  ></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        className="d-flex justify-content-center align-items-center m-5"
        data-bs-toggle="modal"
        data-bs-target="#addAssetModal"
      >
        <button
          className="btn btn-primary position-fixed start-50 translate-middle-x bottom-0 mb-4"
          data-bs-toggle="modal"
          data-bs-target="#addAssetModal"
        >
          Add Asset
        </button>
      </div>
      <div
        className="modal fade"
        id="addAssetModal"
        tabIndex="-1"
        aria-labelledby="addAssetModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="addAssetModalLabel">
                Add New Asset
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Asset Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label">Image</label>
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                    required
                  />
                </div>

                <select
                  className="form-control"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Select Category</option>

                  {categories?.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>

                <div className="modal-footer d-flex justify-content-center">
                  <button type="submit" className=" btn btn-primary">
                    Save Asset
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
