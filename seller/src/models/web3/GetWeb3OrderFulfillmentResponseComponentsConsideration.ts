import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3OrderFulfillmentResponseComponentsConsideration {
  recipient: string;
  itemType: number;
  token: string;
  identifierOrCriteria: string;
  startAmount: string;
  endAmount: string;
}

export function GetWeb3OrderFulfillmentResponseComponentsConsiderationFromJSON(json: any): GetWeb3OrderFulfillmentResponseComponentsConsideration {
  return GetWeb3OrderFulfillmentResponseComponentsConsiderationFromJSONTyped(json, false);
}

export function GetWeb3OrderFulfillmentResponseComponentsConsiderationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3OrderFulfillmentResponseComponentsConsideration {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'recipient': json['recipient'],
    'itemType': json['itemType'],
    'token': json['token'],
    'identifierOrCriteria': json['identifierOrCriteria'],
    'startAmount': json['startAmount'],
    'endAmount': json['endAmount'],
  };
}

export function GetWeb3OrderFulfillmentResponseComponentsConsiderationToJSON(value?: GetWeb3OrderFulfillmentResponseComponentsConsideration | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'recipient': value.recipient,
    'itemType': value.itemType,
    'token': value.token,
    'identifierOrCriteria': value.identifierOrCriteria,
    'startAmount': value.startAmount,
    'endAmount': value.endAmount,
  };
}

