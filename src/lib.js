import { images } from "./data";

export const extractCategories = () => {
  const categories = new Set();

  categories.add("All");

  images.forEach((item) => {
    categories.add(item.category);
  });

  return categories;
};

export const filterByCategory = (category) => {
  return images.filter((item) => {
    return item.category === category;
  });
};
