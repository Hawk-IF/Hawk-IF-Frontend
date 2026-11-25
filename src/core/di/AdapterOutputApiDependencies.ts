import ExceptionMapperFactory from "@api/factories/ExceptionMapperFactory";

// Mappers
import ApiExceptionMapper from "@api/mappers/ApiExceptionMapper";

export const exceptionMapperFactory = new ExceptionMapperFactory([
  new ApiExceptionMapper(),
]);
