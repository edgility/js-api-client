import {ApiResponse} from "../base";

export enum SenderType {
    OWN = 'own',
    SHARED = 'shared',
    DEDICATED = 'dedicated',
    CUSTOM = 'custom',
}

export interface SenderIdIndexResponse extends ApiResponse {
    data: Array<SenderId>,
}

export interface AccountDetailsResponse extends ApiResponse {
    data: Account,
}

export type SenderId = {
    type: SenderType,
    type_description: string,
    sender_id: string
    label: string,
    enabled: boolean,
    default: boolean
}

export interface Account {
    id: number;
    firstname: string;
    surname: string;
    email: string;
    mobile: string;
    credits: number;
    settings: AccountSettings
}

export interface AccountSettings {
    allow_contact_duplicates: boolean,
    allow_sms_duplicates: boolean
}

export enum MessageType {
    MMS = 'mms',
    SMS = 'sms'
}

export type GetSenderIdParams = {
    country?: string
    message_type?: MessageType
}

export type GetNumberSenderIdParams = {
    message_type?: MessageType
}
