import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponents {
  offerer: string;
  zone: string;
  offer: Array<{ [key: string]: any; }>;
  consideration: Array<{ [key: string]: any; }>;
  orderType: number;
  startTime: string;
  endTime: string;
  zoneHash: string;
  salt: string;
  conduitKey: string;
  counter: string;
}

export function CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponentsFromJSON(json: any): CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponents {
  return CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponentsFromJSONTyped(json, false);
}

export function CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'offerer': json['offerer'],
    'zone': json['zone'],
    'offer': json['offer'],
    'consideration': json['consideration'],
    'orderType': json['orderType'],
    'startTime': json['startTime'],
    'endTime': json['endTime'],
    'zoneHash': json['zoneHash'],
    'salt': json['salt'],
    'conduitKey': json['conduitKey'],
    'counter': json['counter'],
  };
}

export function CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponentsToJSON(value?: CreateWeb3OrderFulfillmentBatchResponseFulfillmentsComponents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'offerer': value.offerer,
    'zone': value.zone,
    'offer': value.offer,
    'consideration': value.consideration,
    'orderType': value.orderType,
    'startTime': value.startTime,
    'endTime': value.endTime,
    'zoneHash': value.zoneHash,
    'salt': value.salt,
    'conduitKey': value.conduitKey,
    'counter': value.counter,
  };
}

