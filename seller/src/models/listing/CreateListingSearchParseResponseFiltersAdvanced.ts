import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingSearchParseResponseFiltersAdvanced {
  createdFrom?: string | null;
  createdTo?: string | null;
  modifiedFrom?: string | null;
  modifiedTo?: string | null;
  soldFrom?: string | null;
  soldTo?: string | null;
  lastListedFrom?: string | null;
  lastListedTo?: string | null;
  brand?: string | null;
  category?: string | null;
  minPrice?: string | null;
  maxPrice?: string | null;
  importOrigin?: CreateListingSearchParseResponseFiltersAdvancedImportOriginEnum;
  missingSaleDetails?: boolean | null;
  duplicates?: boolean | null;
  listedOutOfStock?: boolean | null;
  stillLive?: boolean | null;
  managedByApp?: boolean | null;
  promotedOn?: string | null;
  boosted?: boolean | null;
}

export enum CreateListingSearchParseResponseFiltersAdvancedImportOriginEnum {
  Manual = 'manual',
  Imported = 'imported',
  Orphan = 'orphan'
}

export function CreateListingSearchParseResponseFiltersAdvancedFromJSON(json: any): CreateListingSearchParseResponseFiltersAdvanced {
  return CreateListingSearchParseResponseFiltersAdvancedFromJSONTyped(json, false);
}

export function CreateListingSearchParseResponseFiltersAdvancedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingSearchParseResponseFiltersAdvanced {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'createdFrom': !exists(json, 'createdFrom') ? undefined : json['createdFrom'],
    'createdTo': !exists(json, 'createdTo') ? undefined : json['createdTo'],
    'modifiedFrom': !exists(json, 'modifiedFrom') ? undefined : json['modifiedFrom'],
    'modifiedTo': !exists(json, 'modifiedTo') ? undefined : json['modifiedTo'],
    'soldFrom': !exists(json, 'soldFrom') ? undefined : json['soldFrom'],
    'soldTo': !exists(json, 'soldTo') ? undefined : json['soldTo'],
    'lastListedFrom': !exists(json, 'lastListedFrom') ? undefined : json['lastListedFrom'],
    'lastListedTo': !exists(json, 'lastListedTo') ? undefined : json['lastListedTo'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'minPrice': !exists(json, 'minPrice') ? undefined : json['minPrice'],
    'maxPrice': !exists(json, 'maxPrice') ? undefined : json['maxPrice'],
    'importOrigin': !exists(json, 'importOrigin') ? undefined : json['importOrigin'],
    'missingSaleDetails': !exists(json, 'missingSaleDetails') ? undefined : json['missingSaleDetails'],
    'duplicates': !exists(json, 'duplicates') ? undefined : json['duplicates'],
    'listedOutOfStock': !exists(json, 'listedOutOfStock') ? undefined : json['listedOutOfStock'],
    'stillLive': !exists(json, 'stillLive') ? undefined : json['stillLive'],
    'managedByApp': !exists(json, 'managedByApp') ? undefined : json['managedByApp'],
    'promotedOn': !exists(json, 'promotedOn') ? undefined : json['promotedOn'],
    'boosted': !exists(json, 'boosted') ? undefined : json['boosted'],
  };
}

export function CreateListingSearchParseResponseFiltersAdvancedToJSON(value?: CreateListingSearchParseResponseFiltersAdvanced | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'createdFrom': value.createdFrom,
    'createdTo': value.createdTo,
    'modifiedFrom': value.modifiedFrom,
    'modifiedTo': value.modifiedTo,
    'soldFrom': value.soldFrom,
    'soldTo': value.soldTo,
    'lastListedFrom': value.lastListedFrom,
    'lastListedTo': value.lastListedTo,
    'brand': value.brand,
    'category': value.category,
    'minPrice': value.minPrice,
    'maxPrice': value.maxPrice,
    'importOrigin': value.importOrigin,
    'missingSaleDetails': value.missingSaleDetails,
    'duplicates': value.duplicates,
    'listedOutOfStock': value.listedOutOfStock,
    'stillLive': value.stillLive,
    'managedByApp': value.managedByApp,
    'promotedOn': value.promotedOn,
    'boosted': value.boosted,
  };
}

