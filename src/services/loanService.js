const API_URL = "http://localhost:8080/api/loan/calculate";

export async function calculateLoan(data) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return await response.json();
}
