import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3OrderFulfillmentResponseComponentsConsideration,
  GetWeb3OrderFulfillmentResponseComponentsConsiderationFromJSON,
  GetWeb3OrderFulfillmentResponseComponentsConsiderationFromJSONTyped,
  GetWeb3OrderFulfillmentResponseComponentsConsiderationToJSON,
} from './GetWeb3OrderFulfillmentResponseComponentsConsideration.ts';
import {
  GetWeb3OrderFulfillmentResponseComponentsOffer,
  GetWeb3OrderFulfillmentResponseComponentsOfferFromJSON,
  GetWeb3OrderFulfillmentResponseComponentsOfferFromJSONTyped,
  GetWeb3OrderFulfillmentResponseComponentsOfferToJSON,
} from './GetWeb3OrderFulfillmentResponseComponentsOffer.ts';

export interface GetWeb3OrderFulfillmentResponseComponents {
  offerer: string;
  zone: string;
  offer: Array<GetWeb3OrderFulfillmentResponseComponentsOffer>;
  consideration: Array<GetWeb3OrderFulfillmentResponseComponentsConsideration>;
  orderType: number;
  startTime: string;
  endTime: string;
  zoneHash: string;
  salt: string;
  conduitKey: string;
  counter: string;
}

export function GetWeb3OrderFulfillmentResponseComponentsFromJSON(json: any): GetWeb3OrderFulfillmentResponseComponents {
  return GetWeb3OrderFulfillmentResponseComponentsFromJSONTyped(json, false);
}

export function GetWeb3OrderFulfillmentResponseComponentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3OrderFulfillmentResponseComponents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'offerer': json['offerer'],
    'zone': json['zone'],
    'offer': ((json['offer'] as Array<any>).map(GetWeb3OrderFulfillmentResponseComponentsOfferFromJSON)),
    'consideration': ((json['consideration'] as Array<any>).map(GetWeb3OrderFulfillmentResponseComponentsConsiderationFromJSON)),
    'orderType': json['orderType'],
    'startTime': json['startTime'],
    'endTime': json['endTime'],
    'zoneHash': json['zoneHash'],
    'salt': json['salt'],
    'conduitKey': json['conduitKey'],
    'counter': json['counter'],
  };
}

export function GetWeb3OrderFulfillmentResponseComponentsToJSON(value?: GetWeb3OrderFulfillmentResponseComponents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'offerer': value.offerer,
    'zone': value.zone,
    'offer': ((value.offer as Array<any>).map(GetWeb3OrderFulfillmentResponseComponentsOfferToJSON)),
    'consideration': ((value.consideration as Array<any>).map(GetWeb3OrderFulfillmentResponseComponentsConsiderationToJSON)),
    'orderType': value.orderType,
    'startTime': value.startTime,
    'endTime': value.endTime,
    'zoneHash': value.zoneHash,
    'salt': value.salt,
    'conduitKey': value.conduitKey,
    'counter': value.counter,
  };
}

