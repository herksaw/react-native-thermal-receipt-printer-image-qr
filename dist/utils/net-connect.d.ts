import { type ICMPResult } from "ping-react-native";
export declare function pingOnce(host: string, options?: {
    packetSize?: number;
    timeout?: number;
}): Promise<ICMPResult>;
export declare const connectToHost: (ipAddress: string, timeout?: number) => Promise<unknown>;
