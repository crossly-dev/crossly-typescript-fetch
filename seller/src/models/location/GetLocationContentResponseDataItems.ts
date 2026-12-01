import { exists, mapValues } from '../../runtime.ts';
export interface GetLocationContentResponseDataItems {
  id: string;
  title?: string | null;
  sku?: string | null;
  imageUrl?: string | null;
  /**
   * Units possessed (inventory_items.quantity).
   */
  quantity: number;
  quantityAvailable: number;
  /**
   * Identified units of this item placed somewhere else.
   */
  unitsElsewhere: number;
}

export function GetLocationContentResponseDataItemsFromJSON(json: any): GetLocationContentResponseDataItems {
  return GetLocationContentResponseDataItemsFromJSONTyped(json, false);
}

export function GetLocationContentResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLocationContentResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'quantity': json['quantity'],
    'quantityAvailable': json['quantityAvailable'],
    'unitsElsewhere': json['unitsElsewhere'],
  };
}

export function GetLocationContentResponseDataItemsToJSON(value?: GetLocationContentResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'sku': value.sku,
    'imageUrl': value.imageUrl,
    'quantity': value.quantity,
    'quantityAvailable': value.quantityAvailable,
    'unitsElsewhere': value.unitsElsewhere,
  };
}

