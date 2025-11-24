import Product from '../../models/product.model';
import { ProductFilters } from '../../models/ProductFilters';
import { PaginationRequestParams } from '../../models/pagination-request-params.model';
import { PaginatedResult } from '../../models/paginated-result.model';

interface ProductRepositoryPort {
    findAll(params: ProductFilters & PaginationRequestParams): Promise<PaginatedResult<Product>>;
    create(product: Product): Promise<Product>;
}

export default ProductRepositoryPort;
