import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItem,
  GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItemFromJSON,
  GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItemFromJSONTyped,
  GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItemToJSON,
} from './GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItem.ts';

/**
 * "All items" default sort and the filter chips (store's tags, categories, and the program chips buyers can
 * narrow by: group buys, rentals, wholesale… — `?f=` on the listings route; absent = DEFAULT_PROGRAM_CHIPS).
 */
export interface GetStorefrontProfileResponseDataProfileAllItems {
  sort: GetStorefrontProfileResponseDataProfileAllItemsSortEnum;
  showTagFilters: boolean;
  showCategoryFilters: boolean;
  programChips?: Array<GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItem> | null;
}

export enum GetStorefrontProfileResponseDataProfileAllItemsSortEnum {
  Manual = 'manual',
  Title = 'title',
  Newest = 'newest',
  Popular = 'popular',
  PriceAsc = 'price_asc',
  PriceDesc = 'price_desc'
}

export function GetStorefrontProfileResponseDataProfileAllItemsFromJSON(json: any): GetStorefrontProfileResponseDataProfileAllItems {
  return GetStorefrontProfileResponseDataProfileAllItemsFromJSONTyped(json, false);
}

export function GetStorefrontProfileResponseDataProfileAllItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontProfileResponseDataProfileAllItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sort': json['sort'],
    'showTagFilters': json['showTagFilters'],
    'showCategoryFilters': json['showCategoryFilters'],
    'programChips': !exists(json, 'programChips') ? undefined : (json['programChips'] === null ? null : (json['programChips'] as Array<any>).map(GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItemFromJSON)),
  };
}

export function GetStorefrontProfileResponseDataProfileAllItemsToJSON(value?: GetStorefrontProfileResponseDataProfileAllItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sort': value.sort,
    'showTagFilters': value.showTagFilters,
    'showCategoryFilters': value.showCategoryFilters,
    'programChips': value.programChips === undefined ? undefined : (value.programChips === null ? null : (value.programChips as Array<any>).map(GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItemToJSON)),
  };
}

