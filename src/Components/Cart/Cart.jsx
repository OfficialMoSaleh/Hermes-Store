import React, { useContext, useEffect, useState } from "react";
import style from "./Cart.module.css";
import { CartContext } from "../Context/CartContext";
import { Link } from "react-router-dom";
import emptyCart from "../../assets/images/Empty-cart.svg";
import toast from "react-hot-toast";
import { FaTrashAlt, FaShoppingBag } from "react-icons/fa";
import { BiLoaderCircle } from "react-icons/bi";
import { useTranslation } from "../Context/LanguageContext";
import swal from "sweetalert";

export default function Cart() {
  const [loading, setLoading] = useState(true);
  const [loadingActions, setLoadingActions] = useState({});
  const { t, isRtl } = useTranslation();

  const {
    getCartItems,
    updateProductCount,
    deleteProductFromCart,
    removeCart,
    cartItems,
  } = useContext(CartContext);

  async function getCart() {
    try {
      await getCartItems();
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  }

  async function updateCart(productId, count, action) {
    if (count < 1) {
      const willDelete = await swal({
        title: isRtl ? "حذف المنتج" : "Remove Item",
        text: isRtl ? "هل تريد حقاً حذف هذا المنتج من سلة المشتريات؟" : "Do you want to remove this item from your cart?",
        icon: "warning",
        buttons: [t("cancel"), isRtl ? "حذف" : "Remove"],
        dangerMode: true,
      });
      if (willDelete) {
        await deleteProduct(productId);
      }
      return;
    }

    setLoadingActions((prev) => ({ ...prev, [productId]: action }));
    try {
      await updateProductCount(productId, count);
      toast.success(isRtl ? "تم تحديث الكمية بنجاح" : "Quantity updated successfully");
    } catch (error) {
      console.error("Error updating cart:", error);
      toast.error(isRtl ? "فشل تحديث الكمية" : "Failed to update quantity");
    } finally {
      setLoadingActions((prev) => ({ ...prev, [productId]: null }));
    }
  }

  async function deleteProduct(productId) {
    setLoadingActions((prev) => ({ ...prev, [productId]: "delete" }));
    try {
      await deleteProductFromCart(productId);
      toast.success(isRtl ? "تم حذف المنتج من السلة" : "Item removed successfully");
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error(isRtl ? "فشل حذف المنتج" : "Failed to remove item");
    } finally {
      setLoadingActions((prev) => ({ ...prev, [productId]: null }));
    }
  }

  async function clearCart() {
    try {
      const willClear = await swal({
        title: isRtl ? "تفريغ السلة" : "Confirm Clear",
        text: t("clearCartConfirm"),
        icon: "warning",
        buttons: [t("cancel"), t("clearCart")],
        dangerMode: true,
      });

      if (willClear) {
        setLoadingActions((prev) => ({ ...prev, clear: true }));
        await removeCart();
        toast.success(isRtl ? "تم تفريغ السلة بنجاح" : "Cart cleared successfully");
      }
    } catch (error) {
      console.error("Error clearing cart:", error);
      toast.error(isRtl ? "فشل تفريغ السلة" : "Failed to clear cart");
    } finally {
      setLoadingActions((prev) => ({ ...prev, clear: false }));
    }
  }

  useEffect(() => {
    getCart();
  }, []);

  const shippingFee = 50;
  const subtotal = cartItems?.totalCartPrice || 0;
  const total = subtotal + shippingFee;

  return (
    <>
      {loading ? (
        <div className="flex justify-center items-center h-[70vh]">
          <BiLoaderCircle className="animate-spin text-5xl text-blue-500" />
        </div>
      ) : cartItems?.products?.length > 0 ? (
        <div className="container mx-auto my-8 px-4">
          <div className="flex items-center justify-between my-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              {t("shoppingCart")}
            </h1>
            <span className="text-gray-500 text-sm md:text-base font-medium">
              {cartItems?.products?.length}{" "}
              {cartItems?.products?.length === 1
                ? t("itemCount_one")
                : t("itemCount_other")}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Products List */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {cartItems?.products.map((item) => {
                const product = item?.product;
                const productId = product?._id || product?.id;
                const isIncreasing = loadingActions[productId] === "increase";
                const isDecreasing = loadingActions[productId] === "decrease";
                const isDeleting = loadingActions[productId] === "delete";

                return (
                  <div
                    key={productId}
                    className="flex flex-col sm:flex-row items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 gap-4"
                  >
                    <Link
                      to={`/productdetails/${productId}`}
                      className="shrink-0 flex items-center justify-center bg-gray-50 p-2 rounded-lg"
                    >
                      <img
                        src={product?.imageCover}
                        alt={product?.title}
                        className="w-28 h-28 object-contain rounded-md sm:w-32 sm:h-32"
                      />
                    </Link>

                    <div className="flex flex-col sm:flex-row sm:flex-1 sm:items-center sm:justify-between w-full">
                      <div className="text-center sm:text-left rtl:sm:text-right mb-3 sm:mb-0">
                        <Link to={`/productdetails/${productId}`}>
                          <h2 className="text-base md:text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 max-w-md">
                            {product?.title}
                          </h2>
                        </Link>
                        <p className="mt-1 text-sm text-gray-500">
                          {isRtl ? "سعر القطعة:" : "Unit Price:"}{" "}
                          <span className="font-semibold text-gray-700">
                            {item?.price} {t("egp")}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 md:gap-6">
                        {/* Quantity Counter */}
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
                          <button
                            onClick={() =>
                              updateCart(productId, item?.count - 1, "decrease")
                            }
                            disabled={isDecreasing || isIncreasing || isDeleting}
                            aria-label="Decrease quantity"
                            className="px-3 py-1.5 text-gray-600 hover:bg-blue-500 hover:text-white transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {isDecreasing ? (
                              <BiLoaderCircle className="animate-spin text-sm" />
                            ) : (
                              "-"
                            )}
                          </button>
                          <span className="px-3 py-1 text-sm font-semibold text-gray-800 min-w-[2rem] text-center" dir="ltr">
                            {item?.count}
                          </span>
                          <button
                            onClick={() =>
                              updateCart(productId, item?.count + 1, "increase")
                            }
                            disabled={isDecreasing || isIncreasing || isDeleting}
                            aria-label="Increase quantity"
                            className="px-3 py-1.5 text-gray-600 hover:bg-blue-500 hover:text-white transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {isIncreasing ? (
                              <BiLoaderCircle className="animate-spin text-sm" />
                            ) : (
                              "+"
                            )}
                          </button>
                        </div>

                        {/* Line Total */}
                        <p className="text-base font-bold text-gray-800 min-w-[80px] text-right rtl:text-left">
                          {item?.price * item?.count} {t("egp")}
                        </p>

                        {/* Delete Button */}
                        <button
                          onClick={() => deleteProduct(productId)}
                          disabled={isDeleting}
                          title={isRtl ? "حذف المنتج" : "Remove item"}
                          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors duration-200 disabled:opacity-50"
                        >
                          {isDeleting ? (
                            <BiLoaderCircle className="animate-spin text-xl" />
                          ) : (
                            <FaTrashAlt className="text-lg" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Action Buttons below list */}
              <div className="flex justify-between items-center mt-2">
                <Link
                  to="/products"
                  className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors"
                >
                  <span className="rtl:rotate-180">&larr;</span> {isRtl ? "متابعة التسوق" : "Continue Shopping"}
                </Link>

                <button
                  onClick={clearCart}
                  disabled={loadingActions.clear}
                  className="px-4 py-2 flex items-center gap-2 rounded-lg border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 transition-colors disabled:opacity-50"
                >
                  {loadingActions.clear ? (
                    <BiLoaderCircle className="animate-spin text-base" />
                  ) : (
                    <>
                      <FaTrashAlt className="text-sm" /> {t("clearCart")}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-3 border-b">
                  {t("cartSummary")}
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>{t("subtotal")}</span>
                    <span className="font-semibold text-gray-800">{subtotal} {t("egp")}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>{t("shippingCost")}</span>
                    <span className="font-semibold text-gray-800">{shippingFee} {t("egp")}</span>
                  </div>

                  <div className="border-t pt-3 flex justify-between items-center text-base">
                    <div>
                      <p className="font-bold text-gray-900">{t("totalDue")}</p>
                      <p className="text-xs text-gray-500">{t("vatIncluded")}</p>
                    </div>
                    <p className="text-xl font-bold text-gray-900">{total} {t("egp")}</p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <Link
                    to="/checkout"
                    className="w-full py-3 px-4 flex justify-center items-center gap-2 rounded-xl bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-colors duration-200 shadow-sm"
                  >
                    {t("proceedCheckout")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex justify-center items-center flex-col gap-4 my-12 px-4">
          <img
            className="w-full max-w-sm h-64 object-contain"
            src={emptyCart}
            alt="empty cart"
          />
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            {t("emptyCartTitle")}
          </h1>
          <p className="text-gray-500 text-center max-w-md">
            {t("emptyCartSub")}
          </p>
          <Link
            to="/products"
            className="mt-2 px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors duration-200 shadow-sm"
          >
            {t("startShopping")}
          </Link>
        </div>
      )}
    </>
  );
}
