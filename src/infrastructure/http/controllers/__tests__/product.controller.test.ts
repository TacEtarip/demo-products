import ProductController from '../product.controller';
import ProductService from '@app/services/product.service';
import Product from '@domain/models/product.model';
import { PaginatedResult } from '@domain/models/paginated-result.model';
import { Request, Response } from 'express';

describe('ProductController', () => {
    let controller: ProductController;
    let mockService: jest.Mocked<ProductService>;
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;

    beforeEach(() => {
        // Create mock service
        mockService = {
            getAllProducts: jest.fn(),
            createProduct: jest.fn(),
        } as any;

        controller = new ProductController(mockService);

        // Create mock request and response
        mockRequest = {
            query: {},
            body: {},
        };

        mockResponse = {
            json: jest.fn().mockReturnThis(),
            status: jest.fn().mockReturnThis(),
        };

        // Clear all mocks
        jest.clearAllMocks();
    });

    describe('getProducts', () => {
        it('should return paginated products with query parameters', async () => {
            const mockProducts = [
                new Product('1', 'Laptop', 999.99, 'Gaming laptop', 10),
                new Product('2', 'Mouse', 29.99, 'Wireless mouse', 50),
            ];
            const mockResult = new PaginatedResult(mockProducts, 2, 1, 10);

            (mockRequest as any).validatedQuery = {
                page: 1,
                limit: 10,
                name: 'laptop',
                description: 'gaming',
                minPrice: 100,
                maxPrice: 1000,
            };

            mockService.getAllProducts.mockResolvedValue(mockResult);

            await controller.getProducts(mockRequest as Request, mockResponse as Response);

            expect(mockService.getAllProducts).toHaveBeenCalledWith({
                page: 1,
                limit: 10,
                name: 'laptop',
                description: 'gaming',
                minPrice: 100,
                maxPrice: 1000,
            });
            expect(mockResponse.json).toHaveBeenCalledWith(mockResult);
        });

        it('should handle requests with minimal query parameters', async () => {
            const emptyResult = new PaginatedResult([], 0, 1, 10);

            (mockRequest as any).validatedQuery = {
                page: 1,
                limit: 10,
            };

            mockService.getAllProducts.mockResolvedValue(emptyResult);

            await controller.getProducts(mockRequest as Request, mockResponse as Response);

            expect(mockService.getAllProducts).toHaveBeenCalledWith({
                page: 1,
                limit: 10,
                name: undefined,
                description: undefined,
                minPrice: undefined,
                maxPrice: undefined,
            });
            expect(mockResponse.json).toHaveBeenCalledWith(emptyResult);
        });

        it('should propagate service errors', async () => {
            const error = new Error('Service error');
            (mockRequest as any).validatedQuery = { page: 1, limit: 10 };

            mockService.getAllProducts.mockRejectedValue(error);

            await expect(
                controller.getProducts(mockRequest as Request, mockResponse as Response)
            ).rejects.toThrow('Service error');
        });
    });

    describe('createProduct', () => {
        it('should create a product and return 201 status', async () => {
            const requestBody = {
                name: 'Laptop',
                description: 'Gaming laptop',
                price: 999.99,
                stock: 10,
            };

            const createdProduct = new Product('1', 'Laptop', 999.99, 'Gaming laptop', 10);

            mockRequest.body = requestBody;
            mockService.createProduct.mockResolvedValue(createdProduct);

            await controller.createProduct(mockRequest as Request, mockResponse as Response);

            expect(mockService.createProduct).toHaveBeenCalled();
            const productArg = mockService.createProduct.mock.calls[0][0];
            expect(productArg).toBeInstanceOf(Product);
            expect(productArg.getName()).toBe('Laptop');
            expect(productArg.getPrice()).toBe(999.99);
            expect(productArg.getDescription()).toBe('Gaming laptop');
            expect(productArg.getStock()).toBe(10);

            expect(mockResponse.status).toHaveBeenCalledWith(201);
            expect(mockResponse.json).toHaveBeenCalledWith({
                id: '1',
                name: 'Laptop',
                description: 'Gaming laptop',
                price: 999.99,
                stock: 10,
            });
        });

        it('should propagate service errors during creation', async () => {
            const requestBody = {
                name: 'Laptop',
                description: 'Gaming laptop',
                price: 999.99,
                stock: 10,
            };

            const error = new Error('Creation failed');
            mockRequest.body = requestBody;
            mockService.createProduct.mockRejectedValue(error);

            await expect(
                controller.createProduct(mockRequest as Request, mockResponse as Response)
            ).rejects.toThrow('Creation failed');
        });
    });
});
