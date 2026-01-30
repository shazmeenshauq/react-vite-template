export interface Pagination {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
}

export const paginationInitial: Pagination = {
  page: 1,
  per_page: 10,
  total: 0,
  total_pages: 0,
};
