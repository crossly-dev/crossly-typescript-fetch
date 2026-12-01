import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerProfileResponseData {
  id: string;
  email: string;
  displayName?: string | null;
  shippingAddress?: { [key: string]: any; } | null;
  bucksBalanceCents: number;
}

export function GetBuyerProfileResponseDataFromJSON(json: any): GetBuyerProfileResponseData {
  return GetBuyerProfileResponseDataFromJSONTyped(json, false);
}

export function GetBuyerProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerProfileResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'email': json['email'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'shippingAddress': !exists(json, 'shippingAddress') ? undefined : json['shippingAddress'],
    'bucksBalanceCents': json['bucksBalanceCents'],
  };
}

export function GetBuyerProfileResponseDataToJSON(value?: GetBuyerProfileResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'email': value.email,
    'displayName': value.displayName,
    'shippingAddress': value.shippingAddress,
    'bucksBalanceCents': value.bucksBalanceCents,
  };
}

