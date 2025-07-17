import {ApiResponse} from "../base";


export interface TemplateIndexResponse extends ApiResponse {
    data: Array<Template>,
}

export type Template =  {
    id: number;
    user?: number;
    account?: number;
    name: string;
    message: string;
    replies?: boolean;
    sender_id?: string;
    updated: string;
    created: string;
}
