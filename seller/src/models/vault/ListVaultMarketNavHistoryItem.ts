import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketNavHistoryItem {
  day: string;
  markNavCents: number;
  bidNavCents: number;
  liquidationNavCents: number;
  level2Cents: number;
  level3Cents: number;
  units: number;
}

export function ListVaultMarketNavHistoryItemFromJSON(json: any): ListVaultMarketNavHistoryItem {
  return ListVaultMarketNavHistoryItemFromJSONTyped(json, false);
}

export function ListVaultMarketNavHistoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketNavHistoryItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'markNavCents': json['markNavCents'],
    'bidNavCents': json['bidNavCents'],
    'liquidationNavCents': json['liquidationNavCents'],
    'level2Cents': json['level2Cents'],
    'level3Cents': json['level3Cents'],
    'units': json['units'],
  };
}

export function ListVaultMarketNavHistoryItemToJSON(value?: ListVaultMarketNavHistoryItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'markNavCents': value.markNavCents,
    'bidNavCents': value.bidNavCents,
    'liquidationNavCents': value.liquidationNavCents,
    'level2Cents': value.level2Cents,
    'level3Cents': value.level3Cents,
    'units': value.units,
  };
}

