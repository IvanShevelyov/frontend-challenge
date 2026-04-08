export const fetchCats = async (limit = 10) => {
  const res = await fetch(
    `https://api.thecatapi.com/v1/images/search?limit=${limit}`,
  );
  return res.json();
};
