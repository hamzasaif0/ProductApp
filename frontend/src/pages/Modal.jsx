import React, { useState, useImperativeHandle, forwardRef, useRef, useContext, useEffect } from "react";
import { ThemeContext } from "../store/Contextcreator";

export const Modal = forwardRef((props, ref) => {
  const { data, updateProduct } = useContext(ThemeContext);

  const [price, setPrice] = useState("");
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  const dialogRef = useRef(null);

  // whenever `data` changes, sync form state
  useEffect(() => {
    if (data) {
      setName(data.name || "");
      setPrice(data.price || "");
      setImage(data.image || "");
    }
  }, [data]);

  function handleSubmit() {
    if (!data?._id) return;

    updateProduct({ _id: data._id, name, price, image });
    dialogRef.current?.close();
  }

  useImperativeHandle(ref, () => ({
    open: () => dialogRef.current?.showModal(),
    close: () => dialogRef.current?.close(),
  }));

  return (
    <dialog
      ref={dialogRef}
      className="p-6 rounded-xl shadow-lg 
                 relative top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                 bg-white"
    >
      <form className="flex flex-col gap-4 mt-4" method="dialog">
        <input
          type="text"
          placeholder="Product Name"
          className="border-2 p-3 md:w-xl rounded-lg"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          className="border-2 p-3 rounded-lg"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL"
          className="border-2 p-3 rounded-lg"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <div className="flex gap-2">
          <button
            type="button"
            className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition-colors"
            onClick={handleSubmit}
          >
            Submit
          </button>
          <button
            type="button"
            className="bg-gray-400 text-white p-3 rounded-lg hover:bg-gray-500 transition-colors"
            onClick={() => dialogRef.current?.close()}
          >
            Close
          </button>
        </div>
      </form>
    </dialog>
  );
});
