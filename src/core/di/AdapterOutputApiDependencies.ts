import ExceptionMapperFactory from "@api/factories/ExceptionMapperFactory";

// Mappers
import ApiExceptionMapper from "@api/mappers/ApiExceptionMapper";
import ApiNetworkExceptionMapper from "@api/mappers/ApiNetworkExceptionMapper";
import ApiServerExceptionMapper from "@api/mappers/ApiServerExceptionMapper";

export const exceptionMapperFactory = new ExceptionMapperFactory([
    new ApiExceptionMapper(),
    new ApiNetworkExceptionMapper(),
    new ApiServerExceptionMapper(),
]);
