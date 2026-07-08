class PaginationService {
  static getPagination(page: number, limit: number) {
    const offset = (page - 1) * limit;
    return { offset, limit };
  }
}

export default PaginationService;