import Product from '@domain/models/product.model';
import { IProductDocument } from '../schemas/product.schema';

export class ProductMapper {
    static toDomain(doc: IProductDocument): Product {
        return new Product(
            doc._id.toString(),
            doc.name,
            doc.price,
            doc.description ?? undefined,
            doc.stock
        );
    }

    static toDomainArray(docs: IProductDocument[]): Product[] {
        return docs.map((doc) => this.toDomain(doc));
    }
}
