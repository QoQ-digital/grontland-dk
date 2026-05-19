import { getPayload, type Payload } from "payload";
import config from "@payload-config";

declare global {
  // eslint-disable-next-line no-var
  var _payloadClient: Promise<Payload> | undefined;
}

export const getPayloadClient = (): Promise<Payload> => {
  if (!global._payloadClient) {
    global._payloadClient = getPayload({ config });
  }
  return global._payloadClient;
};
