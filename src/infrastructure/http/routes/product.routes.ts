import { Router } from 'express';
import ProductController from '../controllers/product.controller';
import ProductService from '@app/services/product.service';
import ProductUseCaseImpl from '@app/usecase/product.usecase.impl';
import ProductRepositoryAdapter from '@infra/database/adapters/ProductRepositoryAdapter';
import { validateDto } from '../middleware/validate-dto.middleware';
import { ValidationSource } from '@shared/enums/validation-source.enum';
import { ProductQueryDto } from '../dto/product-query.dto';
import { ProductCreateDto } from '../dto/product-create.dto';
import { asyncHandler } from '../middleware/error-handler.middleware';

const router = Router();

const repository = new ProductRepositoryAdapter();
const useCase = new ProductUseCaseImpl(repository);
const service = new ProductService(useCase);
const controller = new ProductController(service);

// Define product-related routes here with validation and async error handling
router.get('', validateDto(ProductQueryDto), asyncHandler(controller.getProducts));
router.post(
    '',
    validateDto(ProductCreateDto, ValidationSource.BODY),
    asyncHandler(controller.createProduct)
);

export default router;
