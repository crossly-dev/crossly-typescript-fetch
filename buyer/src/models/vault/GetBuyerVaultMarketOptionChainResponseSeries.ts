import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionChainResponseSeries {
  id: string;
  status: string;
  refVol: number;
  eligibility: { [key: string]: any; };
}

export function GetBuyerVaultMarketOptionChainResponseSeriesFromJSON(json: any): GetBuyerVaultMarketOptionChainResponseSeries {
  return GetBuyerVaultMarketOptionChainResponseSeriesFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionChainResponseSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionChainResponseSeries {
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

export function GetBuyerVaultMarketOptionChainResponseSeriesToJSON(value?: GetBuyerVaultMarketOptionChainResponseSeries | null): any {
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

