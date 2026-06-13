import Papa from "papaparse";

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRLJNOiea_wSxbQSd7Z4dXSo_JQGZ6YOHPpsV4OyQnOz9Y_hAqUowX-uMgGKc_FYrdZXbIW1bF0ywtZ/pub?output=csv";

export async function getMenuItems() {
  const response = await fetch(SHEET_URL);
  const csv = await response.text();

  const parsed = Papa.parse(csv, {
    header: true,
    skipEmptyLines: true,
  });

  return parsed.data;
}
const categoryImages = {
  Cakes: "/images/cake6.png",
  Pastry: "/images/cake7.png",
  "Patty & Snack": "/images/cake8.png",
  "Cookies & Breads": "/images/cake9.png",
};