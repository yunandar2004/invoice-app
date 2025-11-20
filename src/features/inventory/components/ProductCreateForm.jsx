import { storeProducts } from "@/services/products";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function ProductForm() {
  const route = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      // console.log("Submitted Data:", data);
      const res = await storeProducts({
        product_name: data.product_name,
        price: data.price,
      });
      const json = await res.json();
      // console.log(json);

      if (!res.ok) {
        throw new Error(json.message);
      }
      toast.success("Product created successfully!");
      reset();

      if (data.back_to_list) {
        route.push("/dashboard/inventory");
      }
    } catch (err) {
      toast.error(err.message);
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-sm mx-auto">
      <div className="mb-5">
        <label
          htmlFor="product_name"
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
        >
          Product Name <span className="text-red-500">*</span>
        </label>
        <input
          id="product_name"
          placeholder="eg.apple"
          {...register("product_name", {
            required: "Product name is required",
          })}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
          focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
          dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
          dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        />
        {errors.product_name && (
          <p className="text-red-500 text-sm mt-1">
            {errors.product_name.message}
          </p>
        )}
      </div>

      <div className="mb-5">
        <label
          htmlFor="price"
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
        >
          Product Price (MMK) <span className="text-red-500">*</span>
        </label>
        <input
          id="price"
          type="number"
          step="0.01"
          {...register("price", { required: "Price is required", min: 0 })}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
          focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 
          dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
          dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          placeholder="eg. 9.99"
        />
        {errors.price && (
          <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>
        )}
      </div>

      <div className="flex items-start mb-5">
        <div className="flex items-center h-5">
          <input
            id="add"
            type="checkbox"
            className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 
            focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 
            dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800"
          />
        </div>
        <label
          htmlFor="add"
          className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
        >
          Click if you want to add
        </label>
      </div>
      <div className="flex items-start mb-5">
        <div className="flex items-center h-5">
          <input
            id="back_to_list"
            type="checkbox"
            {...register("back_to_list")}
            className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 
            focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 
            dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800"
          />
        </div>
        <label
          htmlFor="back_to_list"
          className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
        >
          Go back to product List
        </label>
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 
        focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm 
        w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 
        dark:hover:bg-blue-700 dark:focus:ring-blue-800 dis"
      >
        {isSubmitting ? "Creating..." : "Create Product"}
      </button>
    </form>
  );
}
