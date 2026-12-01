import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialStreetResponseDataLifeBuskers {
  corner: number;
  sellerName: string;
  shop?: { [key: string]: any; } | null;
  live: { [key: string]: any; };
  href: string;
}

export function GetSpatialStreetResponseDataLifeBuskersFromJSON(json: any): GetSpatialStreetResponseDataLifeBuskers {
  return GetSpatialStreetResponseDataLifeBuskersFromJSONTyped(json, false);
}

export function GetSpatialStreetResponseDataLifeBuskersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetResponseDataLifeBuskers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'corner': json['corner'],
    'sellerName': json['sellerName'],
    'shop': !exists(json, 'shop') ? undefined : json['shop'],
    'live': json['live'],
    'href': json['href'],
  };
}

export function GetSpatialStreetResponseDataLifeBuskersToJSON(value?: GetSpatialStreetResponseDataLifeBuskers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'corner': value.corner,
    'sellerName': value.sellerName,
    'shop': value.shop,
    'live': value.live,
    'href': value.href,
  };
}

