import ProductService from '@app/services/product.service';
import { Request, Response } from 'express';
import { ProductQueryDto } from '../dto/product-query.dto';
import { ProductCreateDto } from '../dto/product-create.dto';
import Product from '@domain/models/product.model';

class ProductController {
    constructor(private productService: ProductService) {}

    getProducts = async (req: Request, res: Response): Promise<void> => {
        const query = (req as any).validatedQuery as ProductQueryDto;

        const result = await this.productService.getAllProducts({
            page: query.page!,
            limit: query.limit!,
            name: query.name,
            description: query.description,
            minPrice: query.minPrice,
            maxPrice: query.maxPrice,
        });

        res.json(result);
    };

    createProduct = async (req: Request, res: Response): Promise<void> => {
        const dto = req.body as ProductCreateDto;

        // Create domain model from DTO
        const product = new Product('', dto.name, dto.price, dto.description, dto.stock);

        const createdProduct = await this.productService.createProduct(product);

        res.status(201).json({
            id: createdProduct.getId(),
            name: createdProduct.getName(),
            description: createdProduct.getDescription(),
            price: createdProduct.getPrice(),
            stock: createdProduct.getStock(),
        });
    };
}

export default ProductController;
