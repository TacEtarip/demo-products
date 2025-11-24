import Product from '../../models/product.model';
import { ProductFilters } from '../../models/ProductFilters';
import { PaginationRequestParams } from '../../models/pagination-request-params.model';
import { PaginatedResult } from '../../models/paginated-result.model';

interface ProductUsecase {
    getAllProducts(
        params: ProductFilters & PaginationRequestParams
    ): Promise<PaginatedResult<Product>>;
    createProduct(product: Product): Promise<Product>;
}

export default ProductUsecase;
