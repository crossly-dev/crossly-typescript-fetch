import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerListingImpactResponseData {
  key: string;
  label: string;
  co2Kg?: number | null;
  waterL?: number | null;
  source: string;
}

export function GetBuyerListingImpactResponseDataFromJSON(json: any): GetBuyerListingImpactResponseData {
  return GetBuyerListingImpactResponseDataFromJSONTyped(json, false);
}

export function GetBuyerListingImpactResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingImpactResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'co2Kg': !exists(json, 'co2Kg') ? undefined : json['co2Kg'],
    'waterL': !exists(json, 'waterL') ? undefined : json['waterL'],
    'source': json['source'],
  };
}

export function GetBuyerListingImpactResponseDataToJSON(value?: GetBuyerListingImpactResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'co2Kg': value.co2Kg,
    'waterL': value.waterL,
    'source': value.source,
  };
}

