import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketKeyStatResponseGemRateOneOf1Category,
  GetVaultMarketKeyStatResponseGemRateOneOf1CategoryFromJSON,
  GetVaultMarketKeyStatResponseGemRateOneOf1CategoryFromJSONTyped,
  GetVaultMarketKeyStatResponseGemRateOneOf1CategoryToJSON,
} from './GetVaultMarketKeyStatResponseGemRateOneOf1Category.ts';
import {
  GetVaultMarketKeyStatResponseGemRateOneOf1Item,
  GetVaultMarketKeyStatResponseGemRateOneOf1ItemFromJSON,
  GetVaultMarketKeyStatResponseGemRateOneOf1ItemFromJSONTyped,
  GetVaultMarketKeyStatResponseGemRateOneOf1ItemToJSON,
} from './GetVaultMarketKeyStatResponseGemRateOneOf1Item.ts';

export interface GetVaultMarketKeyStatResponseGemRate {
  error?: string;
  bookKey?: string;
  categorySlug?: string | null;
  item?: GetVaultMarketKeyStatResponseGemRateOneOf1Item;
  category?: GetVaultMarketKeyStatResponseGemRateOneOf1Category | null;
  gemFloors?: { [key: string]: any; };
}

export function GetVaultMarketKeyStatResponseGemRateFromJSON(json: any): GetVaultMarketKeyStatResponseGemRate {
  return GetVaultMarketKeyStatResponseGemRateFromJSONTyped(json, false);
}

export function GetVaultMarketKeyStatResponseGemRateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketKeyStatResponseGemRate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'error': !exists(json, 'error') ? undefined : json['error'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'categorySlug': !exists(json, 'categorySlug') ? undefined : json['categorySlug'],
    'item': !exists(json, 'item') ? undefined : GetVaultMarketKeyStatResponseGemRateOneOf1ItemFromJSON(json['item']),
    'category': !exists(json, 'category') ? undefined : GetVaultMarketKeyStatResponseGemRateOneOf1CategoryFromJSON(json['category']),
    'gemFloors': !exists(json, 'gemFloors') ? undefined : json['gemFloors'],
  };
}

export function GetVaultMarketKeyStatResponseGemRateToJSON(value?: GetVaultMarketKeyStatResponseGemRate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'error': value.error,
    'bookKey': value.bookKey,
    'categorySlug': value.categorySlug,
    'item': GetVaultMarketKeyStatResponseGemRateOneOf1ItemToJSON(value.item),
    'category': GetVaultMarketKeyStatResponseGemRateOneOf1CategoryToJSON(value.category),
    'gemFloors': value.gemFloors,
  };
}

