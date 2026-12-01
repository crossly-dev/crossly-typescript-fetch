import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3CrosslistRequestOrdersComponents {
  offerer: string;
  zone: string;
  offer: Array<{ [key: string]: any; }>;
  consideration: Array<{ [key: string]: any; }>;
  orderType: any | null;
  startTime: string;
  endTime: string;
  zoneHash: string;
  salt: string;
  conduitKey: string;
  counter: string;
}

export function CreateWeb3CrosslistRequestOrdersComponentsFromJSON(json: any): CreateWeb3CrosslistRequestOrdersComponents {
  return CreateWeb3CrosslistRequestOrdersComponentsFromJSONTyped(json, false);
}

export function CreateWeb3CrosslistRequestOrdersComponentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3CrosslistRequestOrdersComponents {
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

export function CreateWeb3CrosslistRequestOrdersComponentsToJSON(value?: CreateWeb3CrosslistRequestOrdersComponents | null): any {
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

