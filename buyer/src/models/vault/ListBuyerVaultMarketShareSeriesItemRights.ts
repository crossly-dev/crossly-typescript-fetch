import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerVaultMarketShareSeriesItemRights {
  collateral: boolean;
  lendable: boolean;
  shortable: boolean;
}

export function ListBuyerVaultMarketShareSeriesItemRightsFromJSON(json: any): ListBuyerVaultMarketShareSeriesItemRights {
  return ListBuyerVaultMarketShareSeriesItemRightsFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketShareSeriesItemRightsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareSeriesItemRights {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'collateral': json['collateral'],
    'lendable': json['lendable'],
    'shortable': json['shortable'],
  };
}

export function ListBuyerVaultMarketShareSeriesItemRightsToJSON(value?: ListBuyerVaultMarketShareSeriesItemRights | null): any {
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

