import { exists, mapValues } from '../../runtime.ts';
export interface CreateGroupBuyRequestPlacement {
  storefront?: boolean;
  site?: boolean;
  marketplace?: boolean;
  pinned?: boolean;
}

export function CreateGroupBuyRequestPlacementFromJSON(json: any): CreateGroupBuyRequestPlacement {
  return CreateGroupBuyRequestPlacementFromJSONTyped(json, false);
}

export function CreateGroupBuyRequestPlacementFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyRequestPlacement {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefront': !exists(json, 'storefront') ? undefined : json['storefront'],
    'site': !exists(json, 'site') ? undefined : json['site'],
    'marketplace': !exists(json, 'marketplace') ? undefined : json['marketplace'],
    'pinned': !exists(json, 'pinned') ? undefined : json['pinned'],
  };
}

export function CreateGroupBuyRequestPlacementToJSON(value?: CreateGroupBuyRequestPlacement | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefront': value.storefront,
    'site': value.site,
    'marketplace': value.marketplace,
    'pinned': value.pinned,
  };
}

