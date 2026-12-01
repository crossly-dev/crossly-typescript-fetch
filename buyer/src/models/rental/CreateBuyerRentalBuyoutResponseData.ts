import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerRentalBuyoutResponseData {
  priceCents: number;
  creditCents: number;
  dueCents: number;
  enabled: boolean;
  clientSecret?: string | null;
}

export function CreateBuyerRentalBuyoutResponseDataFromJSON(json: any): CreateBuyerRentalBuyoutResponseData {
  return CreateBuyerRentalBuyoutResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerRentalBuyoutResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalBuyoutResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceCents': json['priceCents'],
    'creditCents': json['creditCents'],
    'dueCents': json['dueCents'],
    'enabled': json['enabled'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
  };
}

export function CreateBuyerRentalBuyoutResponseDataToJSON(value?: CreateBuyerRentalBuyoutResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceCents': value.priceCents,
    'creditCents': value.creditCents,
    'dueCents': value.dueCents,
    'enabled': value.enabled,
    'clientSecret': value.clientSecret,
  };
}

