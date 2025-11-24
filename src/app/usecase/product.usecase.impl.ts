import Product from '@domain/models/product.model';
import ProductUsecase from '@domain/ports/in/product.usecase';
import ProductRepositoryPort from '@domain/ports/out/product.repository.port';
import { ProductFilters } from '@domain/models/ProductFilters';
import { PaginationRequestParams } from '@domain/models/pagination-request-params.model';
import { PaginatedResult } from '@domain/models/paginated-result.model';

class ProductUseCaseImpl implements ProductUsecase {
    private productRepository: ProductRepositoryPort;

    constructor(productRepository: ProductRepositoryPort) {
        this.productRepository = productRepository;
    }

    async getAllProducts(
        params: ProductFilters & PaginationRequestParams
    ): Promise<PaginatedResult<Product>> {
        return this.productRepository.findAll(params);
    }

    async createProduct(product: Product): Promise<Product> {
        return this.productRepository.create(product);
    }
}

export default ProductUseCaseImpl;
