// @ts-ignore
// import Ping from '@charles-johnson/react-native-ping';

// pingHelper.ts
import { ICMP, type ICMPResult } from "ping-react-native";

export async function pingOnce(
  host: string,
  options: { packetSize?: number; timeout?: number } = {}
): Promise<ICMPResult> {
  return new Promise((resolve, reject) => {
    const icmp = new ICMP({
      host,
      // packetSize: options.packetSize ?? 64,
      timeout: options.timeout ?? 4000,
      count: 1, // single ping like Ping.start
    });

    let resolved = false;

    icmp.ping((res: ICMPResult) => {
      icmp.stop();

      if (!resolved && res.isEnded) {
        resolved = true;
        resolve(res);
      }
    });

    // Fallback reject in case nothing comes back
    setTimeout(() => {
      icmp.stop();

      if (!resolved) {
        reject(new Error("Ping timeout"));
      }
    }, (options.timeout ?? 1000) + 500);
  });
}

export const connectToHost = (ipAddress: string, timeout = 4000) => {
  return new Promise(async (resolve, reject) => {
    try {
      /**
       *
       * Get RTT (Round-trip delay time)
       *
       * @static
       * @param {string} ipAddress - For example : 8.8.8.8
       * @param {Object} option - Some optional operations
       * @param {number} option.timeout - timeout
       * @returns
       * @memberof Ping
       */
      // await Ping.start(ipAddress, { timeout: timeout });
      await pingOnce(ipAddress, { timeout: timeout });
      resolve(true)
    } catch (error) {
      reject(error)
    }
  })
}
