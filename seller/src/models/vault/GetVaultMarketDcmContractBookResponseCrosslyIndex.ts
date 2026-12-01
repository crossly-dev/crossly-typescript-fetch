import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketDcmContractBookResponseCrosslyIndex {
  slug: string;
  name: string;
  value: number;
  day: string;
}

export function GetVaultMarketDcmContractBookResponseCrosslyIndexFromJSON(json: any): GetVaultMarketDcmContractBookResponseCrosslyIndex {
  return GetVaultMarketDcmContractBookResponseCrosslyIndexFromJSONTyped(json, false);
}

export function GetVaultMarketDcmContractBookResponseCrosslyIndexFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmContractBookResponseCrosslyIndex {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'value': json['value'],
    'day': json['day'],
  };
}

export function GetVaultMarketDcmContractBookResponseCrosslyIndexToJSON(value?: GetVaultMarketDcmContractBookResponseCrosslyIndex | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'value': value.value,
    'day': value.day,
  };
}

