import useAccountStore from "@/stores/useAccountStore";
import { token } from "./profile";

export const productApiUrl = `${process.env.NEXT_PUBLIC_API_URL}/products`;

export const productFetcher = (...args) =>
  fetch(...args, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${useAccountStore.getState().token}`,
    },
  }).then((res) => res.json());

export const storeProducts = (payload) => {
  return fetch(`${productApiUrl}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${useAccountStore.getState().token}`,
    },
    body: JSON.stringify(payload),
  });
};

export const destroyProduct = (id) => {
  return fetch(`${productApiUrl}/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${useAccountStore.getState().token}`,
    },
  });
};

export const updateProduct = (payload, id) => {
  return fetch(`${productApiUrl}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${useAccountStore.getState().token}`,
    },
    body: JSON.stringify(payload),
  });
};
