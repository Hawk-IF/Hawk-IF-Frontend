import axios from "axios";

// Config
import { Settings } from "@infra/config/Settings";

// Exceptions
import { NetworkException } from "../exceptions/NetworkException";
import { TimeoutException } from "../exceptions/TimeoutException";
import { ServerUnavailableException } from "../exceptions/ServerUnavailableException";
import { ApiException } from "../exceptions/ApiException";

const mainApi = axios.create({
    baseURL: Settings.API_URL,
    withCredentials: true,
    timeout: Settings.API_TIMEOUT,
    headers: {
        "Content-Type": "application/json",
    },
});

mainApi.interceptors.response.use(
    (response) => response,

    (error: unknown) => {
        if (!axios.isAxiosError(error)) {
            return Promise.reject(error);
        }

        if (!error.response) {
            if (error.code === "ERR_NETWORK") {
                const isOffline =
                    typeof navigator !== "undefined" && !navigator.onLine;

                return Promise.reject(
                    new NetworkException(
                        isOffline
                            ? "Sem conexão com a internet."
                            : "Não foi possível conectar ao servidor.",
                        { cause: error },
                    ),
                );
            }

            if (
                error.code === "ECONNABORTED" ||
                error.code === "ETIMEDOUT"
            ) {
                return Promise.reject(
                    new TimeoutException(undefined, { cause: error }),
                );
            }

            return Promise.reject(
                new NetworkException("Erro de conexão.", {
                    cause: error,
                }),
            );
        }

        const { status, data } = error.response;

        if ([502, 503, 504].includes(status)) {
            return Promise.reject(
                new ServerUnavailableException(undefined, {
                    cause: error,
                }),
            );
        }

        const message =
            typeof data?.message === "string"
                ? data.message
                : "Ocorreu um erro inesperado.";

        return Promise.reject(
            new ApiException(
                message,
                status,
                { cause: error }
            ),
        );
    },
);

export { mainApi };
