import { exists, mapValues } from '../../runtime.ts';
export interface GetGroupBuyResponseDataPlacement {
  storefront: boolean;
  site: boolean;
  marketplace: boolean;
  pinned: boolean;
}

export function GetGroupBuyResponseDataPlacementFromJSON(json: any): GetGroupBuyResponseDataPlacement {
  return GetGroupBuyResponseDataPlacementFromJSONTyped(json, false);
}

export function GetGroupBuyResponseDataPlacementFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGroupBuyResponseDataPlacement {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefront': json['storefront'],
    'site': json['site'],
    'marketplace': json['marketplace'],
    'pinned': json['pinned'],
  };
}

export function GetGroupBuyResponseDataPlacementToJSON(value?: GetGroupBuyResponseDataPlacement | null): any {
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

