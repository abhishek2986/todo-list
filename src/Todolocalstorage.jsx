import React from "react";
const todokey = "todokey";

export const LocalGetstorage = () => {
  const rawtodos = localStorage.getItem(todokey);
  if (!rawtodos) return [];
  return JSON.parse(rawtodos);
};
export const LocalSetstorage = (value) => {
  // save data into localstorage
  localStorage.setItem(todokey, JSON.stringify(value));
};
