export class ProductFilters {
    constructor(
        public readonly name?: string,
        public readonly description?: string,
        public readonly minPrice?: number,
        public readonly maxPrice?: number
    ) {}
}
