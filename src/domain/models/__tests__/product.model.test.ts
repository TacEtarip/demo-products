import Product from '../product.model';

describe('Product Domain Model', () => {
    describe('Constructor', () => {
        it('should create a product with all properties', () => {
            const product = new Product('1', 'Laptop', 999.99, 'Gaming laptop', 10);

            expect(product.getId()).toBe('1');
            expect(product.getName()).toBe('Laptop');
            expect(product.getPrice()).toBe(999.99);
            expect(product.getDescription()).toBe('Gaming laptop');
            expect(product.getStock()).toBe(10);
        });

        it('should create a product with default stock value', () => {
            const product = new Product('1', 'Laptop', 999.99, 'Gaming laptop');

            expect(product.getStock()).toBe(0);
        });

        it('should create a product without description', () => {
            const product = new Product('1', 'Laptop', 999.99);

            expect(product.getDescription()).toBeUndefined();
        });
    });

    describe('Getters', () => {
        let product: Product;

        beforeEach(() => {
            product = new Product('1', 'Laptop', 999.99, 'Gaming laptop', 10);
        });

        it('should return the correct id', () => {
            expect(product.getId()).toBe('1');
        });

        it('should return the correct name', () => {
            expect(product.getName()).toBe('Laptop');
        });

        it('should return the correct price', () => {
            expect(product.getPrice()).toBe(999.99);
        });

        it('should return the correct description', () => {
            expect(product.getDescription()).toBe('Gaming laptop');
        });

        it('should return the correct stock', () => {
            expect(product.getStock()).toBe(10);
        });
    });

    describe('Setters', () => {
        let product: Product;

        beforeEach(() => {
            product = new Product('1', 'Laptop', 999.99, 'Gaming laptop', 10);
        });

        it('should update the id', () => {
            product.setId('2');
            expect(product.getId()).toBe('2');
        });

        it('should update the name', () => {
            product.setName('Desktop');
            expect(product.getName()).toBe('Desktop');
        });

        it('should update the price', () => {
            product.setPrice(1299.99);
            expect(product.getPrice()).toBe(1299.99);
        });

        it('should update the description', () => {
            product.setDescription('Professional laptop');
            expect(product.getDescription()).toBe('Professional laptop');
        });

        it('should update the stock', () => {
            product.setStock(20);
            expect(product.getStock()).toBe(20);
        });
    });
});
