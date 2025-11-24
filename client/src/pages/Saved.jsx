import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSavedAsset,
  assetToggle,
  assetDelete,
} from "../redux/slices/assetSlice";

function Saved() {
  const dispatch = useDispatch();

  const { item, loading, error } = useSelector((state) => state.assets);

  useEffect(() => {
    dispatch(fetchSavedAsset());
  }, [dispatch]);

  const saveToggle = async (id) => {
    try {
      await dispatch(assetToggle(id)).unwrap();
      alert("Asset Unsaved Successfully!");
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Failed to unsave asset");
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
    </>
  );
}

export default Saved;
