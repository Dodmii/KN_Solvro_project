export const fetchCocktails = async () => {

  const response = await fetch('https://cocktails.solvro.pl/api/v1/cocktails');
  
  if (!response.ok) {
    throw new Error('Nie udało się pobrać koktajli');
  }
  
  return response.json();
};