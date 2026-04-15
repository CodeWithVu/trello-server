export const pagingSkipValue = (page, itemsPerPage) => {

  // luôn đảm bảo giá trị ko hợp lệ thì trả về 0
  if (!page || !itemsPerPage) return 0
  if (page <= 0 || itemsPerPage <= 0) return 0

  /**
   * Giải thích công thức
   * Giả sử mỗi page hiển thị 12 sản phẩm
   * Case 01: User đứng ở page 1 thì sẽ lấy 1 - 1 = 0 sau đó * 12 thì = 0, lúc này giá trị skip là 0
   * Case 02: User đứng ở page 2 thì lấy 2 - 1 = 1 * 12  = 12 lúc này giá trị skip = 12 => skip 12 bản ghi của page 1 trước đó
   * Case 03: User đứng ở page 5 thì lấy 5 - 1 = 4 * 12 - 48 lúc này giá trị skip = 48, => skip 48 giá trị của 4 page trước dó
   */

  return (page - 1) * itemsPerPage
}