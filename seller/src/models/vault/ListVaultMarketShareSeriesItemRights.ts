import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareSeriesItemRights {
  collateral: boolean;
  lendable: boolean;
  shortable: boolean;
}

export function ListVaultMarketShareSeriesItemRightsFromJSON(json: any): ListVaultMarketShareSeriesItemRights {
  return ListVaultMarketShareSeriesItemRightsFromJSONTyped(json, false);
}

export function ListVaultMarketShareSeriesItemRightsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareSeriesItemRights {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'collateral': json['collateral'],
    'lendable': json['lendable'],
    'shortable': json['shortable'],
  };
}

export function ListVaultMarketShareSeriesItemRightsToJSON(value?: ListVaultMarketShareSeriesItemRights | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'collateral': value.collateral,
    'lendable': value.lendable,
    'shortable': value.shortable,
  };
}

