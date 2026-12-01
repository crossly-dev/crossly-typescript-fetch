import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalResponseDataBuyout {
  priceCents: number;
  creditCents: number;
  dueCents: number;
  enabled: boolean;
}

export function GetRentalResponseDataBuyoutFromJSON(json: any): GetRentalResponseDataBuyout {
  return GetRentalResponseDataBuyoutFromJSONTyped(json, false);
}

export function GetRentalResponseDataBuyoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalResponseDataBuyout {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceCents': json['priceCents'],
    'creditCents': json['creditCents'],
    'dueCents': json['dueCents'],
    'enabled': json['enabled'],
  };
}

export function GetRentalResponseDataBuyoutToJSON(value?: GetRentalResponseDataBuyout | null): any {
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
  };
}

