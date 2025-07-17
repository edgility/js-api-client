import {ApiResponse} from "../base";

export type Contact = {
    id: number,
    user?: number,
    account?: number,
    country?: number,

    firstname?: string,
    surname?: string,
    email?: string,
    number: string,
    updated: string,
    created: string,
}

export interface ContactIndexResponse extends ApiResponse {
    data: Array<Contact>,
}

export type ContactData = {
    firstname?: string,
    surname?: string,
    email?: string,
    number: string,
    groups?: Array<number>,
    metadata?: {
        [key: string]: string
    }
}


export type ListParams = {
    search?: string
}
