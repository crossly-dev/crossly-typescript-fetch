import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketShareSeryResponseDrop,
  GetBuyerVaultMarketShareSeryResponseDropFromJSON,
  GetBuyerVaultMarketShareSeryResponseDropFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponseDropToJSON,
} from './GetBuyerVaultMarketShareSeryResponseDrop.ts';
import {
  ListBuyerVaultMarketShareSeriesItem,
  ListBuyerVaultMarketShareSeriesItemFromJSON,
  ListBuyerVaultMarketShareSeriesItemFromJSONTyped,
  ListBuyerVaultMarketShareSeriesItemToJSON,
} from './ListBuyerVaultMarketShareSeriesItem.ts';

export interface ListBuyerVaultMarketShareDropsItem {
  series: ListBuyerVaultMarketShareSeriesItem;
  drop: GetBuyerVaultMarketShareSeryResponseDrop;
}

export function ListBuyerVaultMarketShareDropsItemFromJSON(json: any): ListBuyerVaultMarketShareDropsItem {
  return ListBuyerVaultMarketShareDropsItemFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketShareDropsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareDropsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'series': ListBuyerVaultMarketShareSeriesItemFromJSON(json['series']),
    'drop': GetBuyerVaultMarketShareSeryResponseDropFromJSON(json['drop']),
  };
}

export function ListBuyerVaultMarketShareDropsItemToJSON(value?: ListBuyerVaultMarketShareDropsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'series': ListBuyerVaultMarketShareSeriesItemToJSON(value.series),
    'drop': GetBuyerVaultMarketShareSeryResponseDropToJSON(value.drop),
  };
}

