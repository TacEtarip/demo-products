import ProductService from '../product.service';
import ProductUsecase from '@domain/ports/in/product.usecase';
import Product from '@domain/models/product.model';
import { PaginatedResult } from '@domain/models/paginated-result.model';
import logger from '@shared/logger/logger';

// Mock the logger
jest.mock('@shared/logger/logger', () => ({
    info: jest.fn(),
}));

describe('ProductService', () => {
    let productService: ProductService;
    let mockProductUsecase: jest.Mocked<ProductUsecase>;

    beforeEach(() => {
        // Create mock use case
        mockProductUsecase = {
            getAllProducts: jest.fn(),
            createProduct: jest.fn(),
        };

        productService = new ProductService(mockProductUsecase);

        // Clear all mocks
        jest.clearAllMocks();
    });

    describe('getAllProducts', () => {
        it('should call use case and return paginated products', async () => {
            const mockProducts = [
                new Product('1', 'Laptop', 999.99, 'Gaming laptop', 10),
                new Product('2', 'Mouse', 29.99, 'Wireless mouse', 50),
            ];
            const mockResult = new PaginatedResult(mockProducts, 2, 1, 10);

            mockProductUsecase.getAllProducts.mockResolvedValue(mockResult);

            const params = {
                page: 1,
                limit: 10,
                name: 'laptop',
                minPrice: 100,
                maxPrice: 1000,
            };

            const result = await productService.getAllProducts(params);

            expect(mockProductUsecase.getAllProducts).toHaveBeenCalledWith(params);
            expect(mockProductUsecase.getAllProducts).toHaveBeenCalledTimes(1);
            expect(result).toBe(mockResult);
            expect(logger.info).toHaveBeenCalledWith('ProductService: getAllProducts called', {
                params,
            });
        });

        it('should handle use case errors', async () => {
            const error = new Error('Database connection failed');
            mockProductUsecase.getAllProducts.mockRejectedValue(error);

            const params = { page: 1, limit: 10 };

            await expect(productService.getAllProducts(params)).rejects.toThrow(
                'Database connection failed'
            );
            expect(mockProductUsecase.getAllProducts).toHaveBeenCalledWith(params);
        });
    });

    describe('createProduct', () => {
        it('should call use case and return created product', async () => {
            const product = new Product('', 'Laptop', 999.99, 'Gaming laptop', 10);
            const createdProduct = new Product('1', 'Laptop', 999.99, 'Gaming laptop', 10);

            mockProductUsecase.createProduct.mockResolvedValue(createdProduct);

            const result = await productService.createProduct(product);

            expect(mockProductUsecase.createProduct).toHaveBeenCalledWith(product);
            expect(mockProductUsecase.createProduct).toHaveBeenCalledTimes(1);
            expect(result).toBe(createdProduct);
            expect(logger.info).toHaveBeenCalledWith('ProductService: createProduct called', {
                name: product.getName(),
                price: product.getPrice(),
            });
            expect(logger.info).toHaveBeenCalledWith(
                'ProductService: Product created successfully',
                { id: createdProduct.getId() }
            );
        });

        it('should handle use case errors during creation', async () => {
            const product = new Product('', 'Laptop', 999.99, 'Gaming laptop', 10);
            const error = new Error('Validation failed');

            mockProductUsecase.createProduct.mockRejectedValue(error);

            await expect(productService.createProduct(product)).rejects.toThrow(
                'Validation failed'
            );
            expect(mockProductUsecase.createProduct).toHaveBeenCalledWith(product);
        });
    });
});
