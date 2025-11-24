import ProductRepositoryAdapter from '../ProductRepositoryAdapter';
import { ProductModel } from '../../schemas/product.schema';
import Product from '@domain/models/product.model';
import { PaginatedResult } from '@domain/models/paginated-result.model';

// Mock the ProductModel
jest.mock('../../schemas/product.schema', () => ({
    ProductModel: {
        find: jest.fn(),
        countDocuments: jest.fn(),
        prototype: {
            save: jest.fn(),
        },
    },
}));

// Mock the ProductMapper
jest.mock('../../mappers/product.mapper', () => ({
    ProductMapper: {
        toDomain: jest.fn(),
        toDomainArray: jest.fn(),
    },
}));

import { ProductMapper } from '../../mappers/product.mapper';

describe('ProductRepositoryAdapter', () => {
    let repository: ProductRepositoryAdapter;
    let mockFind: jest.Mock;
    let mockCountDocuments: jest.Mock;

    beforeEach(() => {
        repository = new ProductRepositoryAdapter();
        mockFind = ProductModel.find as jest.Mock;
        mockCountDocuments = ProductModel.countDocuments as jest.Mock;

        // Clear all mocks
        jest.clearAllMocks();
    });

    describe('findAll', () => {
        it('should return paginated products with filters', async () => {
            const mockDocuments = [
                {
                    _id: '1',
                    name: 'Laptop',
                    price: 999.99,
                    description: 'Gaming laptop',
                    stock: 10,
                },
                { _id: '2', name: 'Mouse', price: 29.99, description: 'Wireless mouse', stock: 50 },
            ];

            const mockProducts = [
                new Product('1', 'Laptop', 999.99, 'Gaming laptop', 10),
                new Product('2', 'Mouse', 29.99, 'Wireless mouse', 50),
            ];

            const mockQuery = {
                skip: jest.fn().mockReturnThis(),
                limit: jest.fn().mockResolvedValue(mockDocuments),
            };

            mockFind.mockReturnValue(mockQuery);
            mockCountDocuments.mockResolvedValue(2);
            (ProductMapper.toDomainArray as jest.Mock).mockReturnValue(mockProducts);

            const result = await repository.findAll({
                page: 1,
                limit: 10,
                name: 'laptop',
                description: 'gaming',
                minPrice: 100,
                maxPrice: 1000,
            });

            expect(mockFind).toHaveBeenCalledWith({
                name: { $regex: 'laptop', $options: 'i' },
                description: { $regex: 'gaming', $options: 'i' },
                price: { $gte: 100, $lte: 1000 },
            });
            expect(mockQuery.skip).toHaveBeenCalledWith(0);
            expect(mockQuery.limit).toHaveBeenCalledWith(10);
            expect(mockCountDocuments).toHaveBeenCalledWith({
                name: { $regex: 'laptop', $options: 'i' },
                description: { $regex: 'gaming', $options: 'i' },
                price: { $gte: 100, $lte: 1000 },
            });
            expect(ProductMapper.toDomainArray).toHaveBeenCalledWith(mockDocuments);
            expect(result).toBeInstanceOf(PaginatedResult);
            expect(result.data).toBe(mockProducts);
            expect(result.total).toBe(2);
            expect(result.page).toBe(1);
            expect(result.limit).toBe(10);
        });

        it('should handle pagination correctly', async () => {
            const mockQuery = {
                skip: jest.fn().mockReturnThis(),
                limit: jest.fn().mockResolvedValue([]),
            };

            mockFind.mockReturnValue(mockQuery);
            mockCountDocuments.mockResolvedValue(0);
            (ProductMapper.toDomainArray as jest.Mock).mockReturnValue([]);

            await repository.findAll({ page: 3, limit: 20 });

            expect(mockQuery.skip).toHaveBeenCalledWith(40); // (3-1) * 20
            expect(mockQuery.limit).toHaveBeenCalledWith(20);
        });

        it('should filter by name only', async () => {
            const mockQuery = {
                skip: jest.fn().mockReturnThis(),
                limit: jest.fn().mockResolvedValue([]),
            };

            mockFind.mockReturnValue(mockQuery);
            mockCountDocuments.mockResolvedValue(0);
            (ProductMapper.toDomainArray as jest.Mock).mockReturnValue([]);

            await repository.findAll({ page: 1, limit: 10, name: 'laptop' });

            expect(mockFind).toHaveBeenCalledWith({
                name: { $regex: 'laptop', $options: 'i' },
            });
        });

        it('should filter by price range only', async () => {
            const mockQuery = {
                skip: jest.fn().mockReturnThis(),
                limit: jest.fn().mockResolvedValue([]),
            };

            mockFind.mockReturnValue(mockQuery);
            mockCountDocuments.mockResolvedValue(0);
            (ProductMapper.toDomainArray as jest.Mock).mockReturnValue([]);

            await repository.findAll({ page: 1, limit: 10, minPrice: 100, maxPrice: 500 });

            expect(mockFind).toHaveBeenCalledWith({
                price: { $gte: 100, $lte: 500 },
            });
        });

        it('should return all products when no filters provided', async () => {
            const mockQuery = {
                skip: jest.fn().mockReturnThis(),
                limit: jest.fn().mockResolvedValue([]),
            };

            mockFind.mockReturnValue(mockQuery);
            mockCountDocuments.mockResolvedValue(0);
            (ProductMapper.toDomainArray as jest.Mock).mockReturnValue([]);

            await repository.findAll({ page: 1, limit: 10 });

            expect(mockFind).toHaveBeenCalledWith({});
        });
    });

    describe('create', () => {
        it('should create and return a new product', async () => {
            const product = new Product('', 'Laptop', 999.99, 'Gaming laptop', 10);
            const savedDoc = {
                _id: '1',
                name: 'Laptop',
                price: 999.99,
                description: 'Gaming laptop',
                stock: 10,
            };

            const mockSave = jest.fn().mockResolvedValue(savedDoc);
            const createdProduct = new Product('1', 'Laptop', 999.99, 'Gaming laptop', 10);

            // Mock ProductModel as a constructor function
            (ProductModel as any) = jest.fn().mockImplementation(() => ({
                save: mockSave,
            }));

            (ProductMapper.toDomain as jest.Mock).mockReturnValue(createdProduct);

            const result = await repository.create(product);

            expect(mockSave).toHaveBeenCalled();
            expect(ProductMapper.toDomain).toHaveBeenCalled();
            expect(result).toBe(createdProduct);
            expect(result.getId()).toBe('1');
        });
    });
});
