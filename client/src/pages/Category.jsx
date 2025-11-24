import { useDispatch, useSelector } from "react-redux";
import { addCategory, fetchAllCategory } from "../redux/slices/categotySlice";
import { useEffect, useState } from "react";
import { categoryToggle } from "../redux/slices/categotySlice";

function Category() {
  const dispatch = useDispatch();

  const { categories } = useSelector((state) => state.category);

  useEffect(() => {
    dispatch(fetchAllCategory());
  }, [dispatch]);

  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    // ✅ Send plain JSON
    await dispatch(addCategory({ name })).unwrap();

    alert("Category Added Successfully!");
    window.location.reload();
  } catch (error) {
    console.error(error);
    alert("Failed to add category");
  }
};


  const toggleCategory = async (id) => {
    try {
      await dispatch(categoryToggle(id)).unwrap();
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Failed to toggle category");
    }
  };

  return (
    <>
      <div className="container mt-4">
        <h3 className="mb-3">Categories</h3>

        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Sl No</th>
              <th>Category Name</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {categories?.map((cat, index) => (
              <tr key={cat.id}>
                <td>{index + 1}</td>
                <td>{cat.name}</td>
                <td>
                  <span className="d-inline-flex align-items-center gap-2 toggle-wrapper">
                    <i
                      className={
                        cat.isActive
                          ? "bi bi-toggle-on text-success toggle-icon fs-2"
                          : "bi bi-toggle2-off text-danger toggle-icon fs-2"
                      }
                      onClick={() => toggleCategory(cat.id)}
                    />
                    <span className="small fw-medium">
                      {cat.isActive ? "Active" : "Inactive"}
                    </span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
          Add Category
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
                Add New Category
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
                  <label className="form-label">Category Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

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

export default Category;
