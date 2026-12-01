import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareSeriesItemMine {
  shares: number;
  bps: number;
  pctText: string;
}

export function ListVaultMarketShareSeriesItemMineFromJSON(json: any): ListVaultMarketShareSeriesItemMine {
  return ListVaultMarketShareSeriesItemMineFromJSONTyped(json, false);
}

export function ListVaultMarketShareSeriesItemMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareSeriesItemMine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shares': json['shares'],
    'bps': json['bps'],
    'pctText': json['pctText'],
  };
}

export function ListVaultMarketShareSeriesItemMineToJSON(value?: ListVaultMarketShareSeriesItemMine | null): any {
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

