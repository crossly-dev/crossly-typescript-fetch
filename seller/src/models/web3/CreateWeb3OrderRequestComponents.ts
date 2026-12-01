import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3OrderRequestComponentsConsideration,
  CreateWeb3OrderRequestComponentsConsiderationFromJSON,
  CreateWeb3OrderRequestComponentsConsiderationFromJSONTyped,
  CreateWeb3OrderRequestComponentsConsiderationToJSON,
} from './CreateWeb3OrderRequestComponentsConsideration.ts';
import {
  CreateWeb3OrderRequestComponentsOffer,
  CreateWeb3OrderRequestComponentsOfferFromJSON,
  CreateWeb3OrderRequestComponentsOfferFromJSONTyped,
  CreateWeb3OrderRequestComponentsOfferToJSON,
} from './CreateWeb3OrderRequestComponentsOffer.ts';

export interface CreateWeb3OrderRequestComponents {
  offerer: string;
  zone: string;
  offer: Array<CreateWeb3OrderRequestComponentsOffer>;
  consideration: Array<CreateWeb3OrderRequestComponentsConsideration>;
  orderType: any | null;
  startTime: string;
  endTime: string;
  zoneHash: string;
  salt: string;
  conduitKey: string;
  counter: string;
}

export function CreateWeb3OrderRequestComponentsFromJSON(json: any): CreateWeb3OrderRequestComponents {
  return CreateWeb3OrderRequestComponentsFromJSONTyped(json, false);
}

export function CreateWeb3OrderRequestComponentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderRequestComponents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'offerer': json['offerer'],
    'zone': json['zone'],
    'offer': ((json['offer'] as Array<any>).map(CreateWeb3OrderRequestComponentsOfferFromJSON)),
    'consideration': ((json['consideration'] as Array<any>).map(CreateWeb3OrderRequestComponentsConsiderationFromJSON)),
    'orderType': json['orderType'],
    'startTime': json['startTime'],
    'endTime': json['endTime'],
    'zoneHash': json['zoneHash'],
    'salt': json['salt'],
    'conduitKey': json['conduitKey'],
    'counter': json['counter'],
  };
}

export function CreateWeb3OrderRequestComponentsToJSON(value?: CreateWeb3OrderRequestComponents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'offerer': value.offerer,
    'zone': value.zone,
    'offer': ((value.offer as Array<any>).map(CreateWeb3OrderRequestComponentsOfferToJSON)),
    'consideration': ((value.consideration as Array<any>).map(CreateWeb3OrderRequestComponentsConsiderationToJSON)),
    'orderType': value.orderType,
    'startTime': value.startTime,
    'endTime': value.endTime,
    'zoneHash': value.zoneHash,
    'salt': value.salt,
    'conduitKey': value.conduitKey,
    'counter': value.counter,
  };
}

