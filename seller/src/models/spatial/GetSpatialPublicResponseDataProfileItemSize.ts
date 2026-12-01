import { exists, mapValues } from '../../runtime.ts';
/**
 * Fallback physical size of one item. Used when the catalog does not publish
 * real dimensions for this product. See the module docblock: where the
 * catalog knows, the catalog wins.
 */
export interface GetSpatialPublicResponseDataProfileItemSize {
  x: number;
  y: number;
  z: number;
}

export function GetSpatialPublicResponseDataProfileItemSizeFromJSON(json: any): GetSpatialPublicResponseDataProfileItemSize {
  return GetSpatialPublicResponseDataProfileItemSizeFromJSONTyped(json, false);
}

export function GetSpatialPublicResponseDataProfileItemSizeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataProfileItemSize {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'x': json['x'],
    'y': json['y'],
    'z': json['z'],
  };
}

export function GetSpatialPublicResponseDataProfileItemSizeToJSON(value?: GetSpatialPublicResponseDataProfileItemSize | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'x': value.x,
    'y': value.y,
    'z': value.z,
  };
}

