const BASE_URL = 'https://disease.sh/v3/covid-19';

export const globalUrl = `${BASE_URL}/all`;
export const countriesUrl = `${BASE_URL}/countries`;

export function fetchJson(url) {
  return fetch(url).then((response) => {
    if (!response.ok) {
      const error = new Error(`Помилка запиту: ${response.status}`);
      error.status = response.status;
      throw error;
    }
    return response.json();
  });
}
