export interface IExceptionMapper {
    supports(error: unknown): boolean;
    map(error: unknown): Error;
}