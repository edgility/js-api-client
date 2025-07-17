import axios, {AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig} from "axios";

type ApiKey = {
    accessToken: string,
    tokenId: string
}

type Config = {
    apiKey?: ApiKey,
    bearerToken?: string
    basePath?: string,
    interceptors?: {
        request?: (value: InternalAxiosRequestConfig) => InternalAxiosRequestConfig,
        requestError?: (error: any) => any,
        response?: (value: AxiosResponse) => AxiosResponse,
        responseError?: (error: any) => any,
    },
    handlers?: {
        onResponseError?: Function,
    }
}

export interface ApiResponse {
    data: any,
    meta: object,
    links: object,
}

export type CursorPagination = {
    cursor?: string
}

export abstract class Base {
    private readonly apiKey: ApiKey
    private readonly bearerToken: string
    public basePath: string
    private readonly basePathV2: string
    private readonly http: AxiosInstance;

    constructor(config: Config) {
        this.apiKey = config.apiKey
        this.bearerToken = config.bearerToken
        this.basePath = config.basePath || 'https://app.touchsms.com.au/api'

        this.basePath = this.basePath.replace(/\/api\/v\d/, '/api');

        this.basePathV2 = this.basePath + '/v2'

        this.http = axios.create({
            baseURL: this.basePathV2 + '/',
            timeout: 30000,
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                ...this.getAuthHeader()
            }
        });

        if (config.interceptors) {
            this.http.interceptors.request.use(config.interceptors.request, config.interceptors.requestError)
            this.http.interceptors.response.use(config.interceptors.response, config.interceptors.responseError)
        }

        if (config.handlers && config.handlers.onResponseError) {
            this.http.interceptors.response.use(undefined, (err) => {
                config.handlers.onResponseError(err)

                return Promise.reject(err);
            })
        }
    }

    public request<T>(url: string, options?: AxiosRequestConfig): Promise<T> {
        return this.http.request({
            url,
            ...options
        }).then(r => r.data)
    }

    public getClient(): AxiosInstance {
        return this.http
    }

    protected getAuthHeader() {
        if (this.apiKey) {
            return {Authorization: 'Basic ' + Buffer.from(this.apiKey.accessToken + ':' + this.apiKey.tokenId).toString('base64')}
        }

        if (this.bearerToken) {
            return {Authorization: `Bearer ${this.bearerToken}`}
        }
    }
}
