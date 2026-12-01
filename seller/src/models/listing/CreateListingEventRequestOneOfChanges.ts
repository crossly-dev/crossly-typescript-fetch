import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingEventRequestOneOfChanges {
  title?: string;
  price?: number;
  quantity?: number;
  url?: string;
  images?: Array<string>;
}

export function CreateListingEventRequestOneOfChangesFromJSON(json: any): CreateListingEventRequestOneOfChanges {
  return CreateListingEventRequestOneOfChangesFromJSONTyped(json, false);
}

export function CreateListingEventRequestOneOfChangesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingEventRequestOneOfChanges {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'images': !exists(json, 'images') ? undefined : json['images'],
  };
}

export function CreateListingEventRequestOneOfChangesToJSON(value?: CreateListingEventRequestOneOfChanges | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'price': value.price,
    'quantity': value.quantity,
    'url': value.url,
    'images': value.images,
  };
}

