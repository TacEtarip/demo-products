import Product from '@domain/models/product.model';
import ProductUsecase from '@domain/ports/in/product.usecase';
import { ProductFilters } from '@domain/models/ProductFilters';
import { PaginationRequestParams } from '@domain/models/pagination-request-params.model';
import { PaginatedResult } from '@domain/models/paginated-result.model';
import logger from '@shared/logger/logger';

class ProductService {
    private productUsecase: ProductUsecase;

    constructor(productUsecase: ProductUsecase) {
        this.productUsecase = productUsecase;
    }

    async getAllProducts(
        params: ProductFilters & PaginationRequestParams
    ): Promise<PaginatedResult<Product>> {
        logger.info('ProductService: getAllProducts called', { params });
        return await this.productUsecase.getAllProducts(params);
    }

    async createProduct(product: Product): Promise<Product> {
        logger.info('ProductService: createProduct called', {
            name: product.getName(),
            price: product.getPrice(),
        });
        const createdProduct = await this.productUsecase.createProduct(product);
        logger.info('ProductService: Product created successfully', {
            id: createdProduct.getId(),
        });
        return createdProduct;
    }
}

export default ProductService;
