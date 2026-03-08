import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface Lead {
    id: bigint;
    name: string;
    email: string;
    language: string;
    tariff: string;
    timestamp: bigint;
    phone: string;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface backendInterface {
    clearAllLeads(): Promise<void>;
    getLeadCount(): Promise<bigint>;
    getLeads(): Promise<Array<Lead>>;
    submitLead(name: string, phone: string, email: string, tariff: string, language: string, timestamp: bigint): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
}
