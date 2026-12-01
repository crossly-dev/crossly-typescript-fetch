import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerWholesaleCartPoResponseData {
  poReference?: string | null;
}

export function UpdateBuyerWholesaleCartPoResponseDataFromJSON(json: any): UpdateBuyerWholesaleCartPoResponseData {
  return UpdateBuyerWholesaleCartPoResponseDataFromJSONTyped(json, false);
}

export function UpdateBuyerWholesaleCartPoResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerWholesaleCartPoResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'poReference': !exists(json, 'poReference') ? undefined : json['poReference'],
  };
}

export function UpdateBuyerWholesaleCartPoResponseDataToJSON(value?: UpdateBuyerWholesaleCartPoResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'poReference': value.poReference,
  };
}

