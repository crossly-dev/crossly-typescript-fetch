import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketGemRateResponseCategory,
  GetVaultMarketGemRateResponseCategoryFromJSON,
  GetVaultMarketGemRateResponseCategoryFromJSONTyped,
  GetVaultMarketGemRateResponseCategoryToJSON,
} from './GetVaultMarketGemRateResponseCategory.ts';
import {
  GetVaultMarketGemRateResponseItem,
  GetVaultMarketGemRateResponseItemFromJSON,
  GetVaultMarketGemRateResponseItemFromJSONTyped,
  GetVaultMarketGemRateResponseItemToJSON,
} from './GetVaultMarketGemRateResponseItem.ts';

export interface GetVaultMarketGemRateResponse {
  bookKey: string;
  categorySlug?: string | null;
  item: GetVaultMarketGemRateResponseItem;
  category?: GetVaultMarketGemRateResponseCategory | null;
  gemFloors: { [key: string]: any; };
}

export function GetVaultMarketGemRateResponseFromJSON(json: any): GetVaultMarketGemRateResponse {
  return GetVaultMarketGemRateResponseFromJSONTyped(json, false);
}

export function GetVaultMarketGemRateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGemRateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'categorySlug': !exists(json, 'categorySlug') ? undefined : json['categorySlug'],
    'item': GetVaultMarketGemRateResponseItemFromJSON(json['item']),
    'category': !exists(json, 'category') ? undefined : GetVaultMarketGemRateResponseCategoryFromJSON(json['category']),
    'gemFloors': json['gemFloors'],
  };
}

export function GetVaultMarketGemRateResponseToJSON(value?: GetVaultMarketGemRateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'categorySlug': value.categorySlug,
    'item': GetVaultMarketGemRateResponseItemToJSON(value.item),
    'category': GetVaultMarketGemRateResponseCategoryToJSON(value.category),
    'gemFloors': value.gemFloors,
  };
}

