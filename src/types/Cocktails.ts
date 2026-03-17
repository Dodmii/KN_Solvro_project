
export interface Cocktail {
  id: string; 
  name: string;
  category: string;
  glass: string;
  instructions: string;
  imageUrl: string;

}


export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    total: number;
  };
}