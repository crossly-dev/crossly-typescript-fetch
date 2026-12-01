import { exists, mapValues } from '../../runtime.ts';
/**
 * Deprecated and ignored: an inventory item has no category (it is a listing fact). Set it on the listing.
 */
export interface CreateInventoryRequestCategory {
  main?: string;
  sub?: string;
  sub2?: string;
}

export function CreateInventoryRequestCategoryFromJSON(json: any): CreateInventoryRequestCategory {
  return CreateInventoryRequestCategoryFromJSONTyped(json, false);
}

export function CreateInventoryRequestCategoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryRequestCategory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'main': !exists(json, 'main') ? undefined : json['main'],
    'sub': !exists(json, 'sub') ? undefined : json['sub'],
    'sub2': !exists(json, 'sub2') ? undefined : json['sub2'],
  };
}

export function CreateInventoryRequestCategoryToJSON(value?: CreateInventoryRequestCategory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'main': value.main,
    'sub': value.sub,
    'sub2': value.sub2,
  };
}

