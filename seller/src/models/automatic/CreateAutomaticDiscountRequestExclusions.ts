import { exists, mapValues } from '../../runtime.ts';
export interface CreateAutomaticDiscountRequestExclusions {
  saleItems?: boolean;
  listingIds?: Array<string>;
  tags?: Array<string>;
}

export function CreateAutomaticDiscountRequestExclusionsFromJSON(json: any): CreateAutomaticDiscountRequestExclusions {
  return CreateAutomaticDiscountRequestExclusionsFromJSONTyped(json, false);
}

export function CreateAutomaticDiscountRequestExclusionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountRequestExclusions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'saleItems': !exists(json, 'saleItems') ? undefined : json['saleItems'],
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
  };
}

export function CreateAutomaticDiscountRequestExclusionsToJSON(value?: CreateAutomaticDiscountRequestExclusions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'saleItems': value.saleItems,
    'listingIds': value.listingIds,
    'tags': value.tags,
  };
}

