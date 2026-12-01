import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerVaultMarketShareSeriesItemMine {
  shares: number;
  bps: number;
  pctText: string;
}

export function ListBuyerVaultMarketShareSeriesItemMineFromJSON(json: any): ListBuyerVaultMarketShareSeriesItemMine {
  return ListBuyerVaultMarketShareSeriesItemMineFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketShareSeriesItemMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareSeriesItemMine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shares': json['shares'],
    'bps': json['bps'],
    'pctText': json['pctText'],
  };
}

export function ListBuyerVaultMarketShareSeriesItemMineToJSON(value?: ListBuyerVaultMarketShareSeriesItemMine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shares': value.shares,
    'bps': value.bps,
    'pctText': value.pctText,
  };
}

