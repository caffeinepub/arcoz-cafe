import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Reservation {
    id: bigint;
    status: Status;
    date: string;
    name: string;
    time: string;
    timestamp: Time;
    phone: string;
    guests: bigint;
}
export type Time = bigint;
export enum Status {
    cancelled = "cancelled",
    pending = "pending",
    confirmed = "confirmed"
}
export interface backendInterface {
    getReservation(id: bigint): Promise<Reservation | null>;
    getReservations(): Promise<Array<Reservation>>;
    makeReservation(name: string, phone: string, date: string, time: string, guests: bigint): Promise<bigint>;
    updateReservationStatus(id: bigint, status: Status): Promise<void>;
}
