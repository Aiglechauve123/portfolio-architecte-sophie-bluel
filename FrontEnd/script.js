// 1. Récupérer les travaux
async function fetchWorks() {
  const response = await fetch("http://localhost:5678/api/works");
  return await response.json();
}