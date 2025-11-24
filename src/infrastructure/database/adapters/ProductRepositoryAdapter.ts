import { ProductModel } from './../schemas/product.schema';
import Product from '@domain/models/product.model';
import ProductRepositoryPort from '@domain/ports/out/product.repository.port';
import { ProductFilters } from '@domain/models/ProductFilters';
import { PaginationRequestParams } from '@domain/models/pagination-request-params.model';
import { PaginatedResult } from '@domain/models/paginated-result.model';
import { ProductMapper } from '../mappers/product.mapper';

class ProductRepositoryAdapter implements ProductRepositoryPort {
    async findAll(
        params: ProductFilters & PaginationRequestParams
    ): Promise<PaginatedResult<Product>> {
        const { page, limit, name, description, minPrice, maxPrice } = params;
        const skip = (page - 1) * limit;

        // Build query based on filters
        const query: any = {};

        if (name) {
            query.name = { $regex: name, $options: 'i' }; // Case-insensitive search
        }

        if (description) {
            query.description = { $regex: description, $options: 'i' }; // Case-insensitive search
        }

        if (minPrice !== undefined || maxPrice !== undefined) {
            query.price = {};
            if (minPrice !== undefined) {
                query.price.$gte = minPrice;
            }
            if (maxPrice !== undefined) {
                query.price.$lte = maxPrice;
            }
        }

        // Execute queries in parallel
        const [products, total] = await Promise.all([
            ProductModel.find(query).skip(skip).limit(limit),
            ProductModel.countDocuments(query),
        ]);

        // Map to domain models using mapper
        const productModels = ProductMapper.toDomainArray(products);

        return new PaginatedResult(productModels, total, page, limit);
    }

    async create(product: Product): Promise<Product> {
        const productDocument = new ProductModel({
            name: product.getName(),
            description: product.getDescription(),
            price: product.getPrice(),
            stock: product.getStock(),
        });

        const savedProduct = await productDocument.save();
        return ProductMapper.toDomain(savedProduct);
    }
}

export default ProductRepositoryAdapter;
