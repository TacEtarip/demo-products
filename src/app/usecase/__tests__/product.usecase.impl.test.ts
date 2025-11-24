import ProductUseCaseImpl from '../product.usecase.impl';
import ProductRepositoryPort from '@domain/ports/out/product.repository.port';
import Product from '@domain/models/product.model';
import { PaginatedResult } from '@domain/models/paginated-result.model';

describe('ProductUseCaseImpl', () => {
    let productUseCase: ProductUseCaseImpl;
    let mockRepository: jest.Mocked<ProductRepositoryPort>;

    beforeEach(() => {
        // Create mock repository
        mockRepository = {
            findAll: jest.fn(),
            create: jest.fn(),
        };

        productUseCase = new ProductUseCaseImpl(mockRepository);

        // Clear all mocks
        jest.clearAllMocks();
    });

    describe('getAllProducts', () => {
        it('should delegate to repository and return paginated results', async () => {
            const mockProducts = [
                new Product('1', 'Laptop', 999.99, 'Gaming laptop', 10),
                new Product('2', 'Mouse', 29.99, 'Wireless mouse', 50),
            ];
            const mockResult = new PaginatedResult(mockProducts, 2, 1, 10);

            mockRepository.findAll.mockResolvedValue(mockResult);

            const params = {
                page: 1,
                limit: 10,
                name: 'laptop',
                description: 'gaming',
                minPrice: 100,
                maxPrice: 1000,
            };

            const result = await productUseCase.getAllProducts(params);

            expect(mockRepository.findAll).toHaveBeenCalledWith(params);
            expect(mockRepository.findAll).toHaveBeenCalledTimes(1);
            expect(result).toBe(mockResult);
            expect(result.data).toHaveLength(2);
            expect(result.total).toBe(2);
            expect(result.page).toBe(1);
            expect(result.limit).toBe(10);
        });

        it('should return empty results when no products found', async () => {
            const emptyResult = new PaginatedResult([], 0, 1, 10);
            mockRepository.findAll.mockResolvedValue(emptyResult);

            const params = { page: 1, limit: 10, name: 'nonexistent' };
            const result = await productUseCase.getAllProducts(params);

            expect(result.data).toHaveLength(0);
            expect(result.total).toBe(0);
        });

        it('should propagate repository errors', async () => {
            const error = new Error('Database error');
            mockRepository.findAll.mockRejectedValue(error);

            const params = { page: 1, limit: 10 };

            await expect(productUseCase.getAllProducts(params)).rejects.toThrow('Database error');
            expect(mockRepository.findAll).toHaveBeenCalledWith(params);
        });
    });

    describe('createProduct', () => {
        it('should delegate to repository and return created product', async () => {
            const product = new Product('', 'Laptop', 999.99, 'Gaming laptop', 10);
            const createdProduct = new Product('1', 'Laptop', 999.99, 'Gaming laptop', 10);

            mockRepository.create.mockResolvedValue(createdProduct);

            const result = await productUseCase.createProduct(product);

            expect(mockRepository.create).toHaveBeenCalledWith(product);
            expect(mockRepository.create).toHaveBeenCalledTimes(1);
            expect(result).toBe(createdProduct);
            expect(result.getId()).toBe('1');
        });

        it('should propagate repository errors during creation', async () => {
            const product = new Product('', 'Laptop', 999.99, 'Gaming laptop', 10);
            const error = new Error('Duplicate key error');

            mockRepository.create.mockRejectedValue(error);

            await expect(productUseCase.createProduct(product)).rejects.toThrow(
                'Duplicate key error'
            );
            expect(mockRepository.create).toHaveBeenCalledWith(product);
        });
    });
});
