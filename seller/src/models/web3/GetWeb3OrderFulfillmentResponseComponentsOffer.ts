import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3OrderFulfillmentResponseComponentsOffer {
  itemType: number;
  token: string;
  identifierOrCriteria: string;
  startAmount: string;
  endAmount: string;
}

export function GetWeb3OrderFulfillmentResponseComponentsOfferFromJSON(json: any): GetWeb3OrderFulfillmentResponseComponentsOffer {
  return GetWeb3OrderFulfillmentResponseComponentsOfferFromJSONTyped(json, false);
}

export function GetWeb3OrderFulfillmentResponseComponentsOfferFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3OrderFulfillmentResponseComponentsOffer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemType': json['itemType'],
    'token': json['token'],
    'identifierOrCriteria': json['identifierOrCriteria'],
    'startAmount': json['startAmount'],
    'endAmount': json['endAmount'],
  };
}

export function GetWeb3OrderFulfillmentResponseComponentsOfferToJSON(value?: GetWeb3OrderFulfillmentResponseComponentsOffer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemType': value.itemType,
    'token': value.token,
    'identifierOrCriteria': value.identifierOrCriteria,
    'startAmount': value.startAmount,
    'endAmount': value.endAmount,
  };
}

