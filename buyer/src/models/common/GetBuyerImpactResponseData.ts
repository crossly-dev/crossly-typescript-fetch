import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerImpactResponseData {
  itemsBought: number;
  itemsWithFigures: number;
  co2Kg: number;
  waterL: number;
}

export function GetBuyerImpactResponseDataFromJSON(json: any): GetBuyerImpactResponseData {
  return GetBuyerImpactResponseDataFromJSONTyped(json, false);
}

export function GetBuyerImpactResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerImpactResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemsBought': json['itemsBought'],
    'itemsWithFigures': json['itemsWithFigures'],
    'co2Kg': json['co2Kg'],
    'waterL': json['waterL'],
  };
}

export function GetBuyerImpactResponseDataToJSON(value?: GetBuyerImpactResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemsBought': value.itemsBought,
    'itemsWithFigures': value.itemsWithFigures,
    'co2Kg': value.co2Kg,
    'waterL': value.waterL,
  };
}

