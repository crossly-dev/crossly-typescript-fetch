import { exists, mapValues } from '../../runtime.ts';
/**
 * The listing's fields; omitted = the builder's sample listing.
 */
export interface CreateSkuPresetPreviewRequestFields {
  itemName?: string | null;
  brand?: string | null;
  category?: string | null;
  condition?: string | null;
  color?: string | null;
  size?: string | null;
  price?: any | null;
  source?: string | null;
  /**
   * The item's location code, for `{location.code}`.
   */
  locationCode?: string | null;
}

export function CreateSkuPresetPreviewRequestFieldsFromJSON(json: any): CreateSkuPresetPreviewRequestFields {
  return CreateSkuPresetPreviewRequestFieldsFromJSONTyped(json, false);
}

export function CreateSkuPresetPreviewRequestFieldsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSkuPresetPreviewRequestFields {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemName': !exists(json, 'item_name') ? undefined : json['item_name'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'color': !exists(json, 'color') ? undefined : json['color'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'locationCode': !exists(json, 'location_code') ? undefined : json['location_code'],
  };
}

export function CreateSkuPresetPreviewRequestFieldsToJSON(value?: CreateSkuPresetPreviewRequestFields | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'item_name': value.itemName,
    'brand': value.brand,
    'category': value.category,
    'condition': value.condition,
    'color': value.color,
    'size': value.size,
    'price': value.price,
    'source': value.source,
    'location_code': value.locationCode,
  };
}

