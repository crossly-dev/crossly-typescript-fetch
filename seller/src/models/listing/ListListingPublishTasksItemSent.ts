import { exists, mapValues } from '../../runtime.ts';
/**
 * What was sent; null when the path did not record it.
 */
export interface ListListingPublishTasksItemSent {
  title?: string | null;
  price?: string | null;
  condition?: string | null;
  brand?: string | null;
  size?: string | null;
  category?: string | null;
  photos?: number | null;
  accountSlot?: number | null;
  /**
   * An update: which fields it pushed.
   */
  fields?: Array<string> | null;
}

export function ListListingPublishTasksItemSentFromJSON(json: any): ListListingPublishTasksItemSent {
  return ListListingPublishTasksItemSentFromJSONTyped(json, false);
}

export function ListListingPublishTasksItemSentFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingPublishTasksItemSent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'photos': !exists(json, 'photos') ? undefined : json['photos'],
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
    'fields': !exists(json, 'fields') ? undefined : json['fields'],
  };
}

export function ListListingPublishTasksItemSentToJSON(value?: ListListingPublishTasksItemSent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'price': value.price,
    'condition': value.condition,
    'brand': value.brand,
    'size': value.size,
    'category': value.category,
    'photos': value.photos,
    'accountSlot': value.accountSlot,
    'fields': value.fields,
  };
}

