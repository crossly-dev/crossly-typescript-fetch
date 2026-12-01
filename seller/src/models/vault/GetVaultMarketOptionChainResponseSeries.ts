import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionChainResponseSeries {
  id: string;
  status: string;
  refVol: number;
  eligibility: { [key: string]: any; };
}

export function GetVaultMarketOptionChainResponseSeriesFromJSON(json: any): GetVaultMarketOptionChainResponseSeries {
  return GetVaultMarketOptionChainResponseSeriesFromJSONTyped(json, false);
}

export function GetVaultMarketOptionChainResponseSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionChainResponseSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'refVol': json['refVol'],
    'eligibility': json['eligibility'],
  };
}

export function GetVaultMarketOptionChainResponseSeriesToJSON(value?: GetVaultMarketOptionChainResponseSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'refVol': value.refVol,
    'eligibility': value.eligibility,
  };
}

