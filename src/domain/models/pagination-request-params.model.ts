export class PaginationRequestParams {
    constructor(
        public readonly page: number,
        public readonly limit: number
    ) {}
}
