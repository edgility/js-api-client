import {ApiResponse} from "../base";

export type SendSmsMessage = {
    to: string,
    from: string,
    body: string,
    campaign?: string,
    reference?: string,
    date?: string
}

export interface SendSmsMessageResult {
    status: string;
    to: string;
    from: string;
    body: string;
    campaign?: string;
    reference?: string;
    meta: SendSmsResultMeta;
}

export interface SendSmsMessageError {
    status: string;
    error_code: string;
    to: string;
    from: string;
    body: string;
    campaign?: string;
    reference?: string;
    date?: string;
}

export interface SendSmsOptions {
    // De-dupe by message hash (to, from, body, data)
    reject_duplicates?: boolean,
    // De-dupe by recipient (to)
    reject_duplicates_by_recipient?: boolean,
}

export interface SendSmsResultMeta {
    size: number;
    parts: number;
    is_unicode: boolean;
    cost: number;
    country: string;
}

export interface SendSmsDrySummaryMeta {
    totalParts: number,
    totalMessages: number,
    totalCredits: number,
    creditBalance: number,
    hasSufficientCredits: boolean,
}

export interface SendSmsDryResponseData {
    meta: SendSmsDrySummaryMeta
    messages: Array<SendSmsMessageResult>,
    errors: Array<SendSmsMessageError>
}

export interface SendSmsSummaryMeta {
    totalParts: number,
    totalMessages: number,
    totalCredits: number,
}

export interface SendSmsResponseData {
    meta: SendSmsSummaryMeta
    messages: Array<SendSmsMessageResult>,
    errors: Array<SendSmsMessageError>
}

export interface SendSmsDryResponse extends ApiResponse {
    data: SendSmsDryResponseData
}

export interface SendSmsResponse extends ApiResponse {
    data: SendSmsResponseData
}

