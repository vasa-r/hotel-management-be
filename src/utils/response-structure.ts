import { envConfig } from "../config/config-env";

interface SuccessResponse<T> {
  success: true;
  message: string;
  data?: T;
}

interface ErrorResponse {
  success: false;
  message: string;
  error?: any;
}

export const successRes = <T>(
  message: string,
  data?: T,
): SuccessResponse<T> => {
  return {
    success: true,
    message,
    data,
  };
};

export const errorRes = (message: string, error?: any): ErrorResponse => {
  return {
    success: false,
    message,
    ...(envConfig.server.env === "development" && { error }),
  };
};
