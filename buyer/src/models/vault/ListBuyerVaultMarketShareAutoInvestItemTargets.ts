import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerVaultMarketShareAutoInvestItemTargets {
  seriesId: string;
  weightBps: number;
}

export function ListBuyerVaultMarketShareAutoInvestItemTargetsFromJSON(json: any): ListBuyerVaultMarketShareAutoInvestItemTargets {
  return ListBuyerVaultMarketShareAutoInvestItemTargetsFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketShareAutoInvestItemTargetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareAutoInvestItemTargets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seriesId': json['seriesId'],
    'weightBps': json['weightBps'],
  };
}

export function ListBuyerVaultMarketShareAutoInvestItemTargetsToJSON(value?: ListBuyerVaultMarketShareAutoInvestItemTargets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seriesId': value.seriesId,
    'weightBps': value.weightBps,
  };
}

