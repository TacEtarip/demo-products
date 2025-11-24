class Product {
    private id: string;
    private name: string;
    private price: number;
    private description?: string;
    private stock: number;

    constructor(id: string, name: string, price: number, description?: string, stock: number = 0) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.description = description;
        this.stock = stock;
    }

    getId(): string {
        return this.id;
    }

    getName(): string {
        return this.name;
    }

    getPrice(): number {
        return this.price;
    }

    getDescription(): string | undefined {
        return this.description;
    }

    getStock(): number {
        return this.stock;
    }

    setId(id: string): void {
        this.id = id;
    }

    setName(name: string): void {
        this.name = name;
    }

    setPrice(price: number): void {
        this.price = price;
    }

    setDescription(description: string): void {
        this.description = description;
    }

    setStock(stock: number): void {
        this.stock = stock;
    }
}

export default Product;
