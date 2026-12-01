import { exists, mapValues } from '../../runtime.ts';
export interface ListListingRevisionsItemDiff {
  brand?: { [key: string]: any; } | null;
  description?: { [key: string]: any; } | null;
  category?: { [key: string]: any; } | null;
  images?: { [key: string]: any; } | null;
  sku?: { [key: string]: any; } | null;
  quantity?: { [key: string]: any; } | null;
  condition?: { [key: string]: any; } | null;
  size?: { [key: string]: any; } | null;
  color?: { [key: string]: any; } | null;
  tags?: { [key: string]: any; } | null;
  title?: { [key: string]: any; } | null;
  price?: { [key: string]: any; } | null;
}

export function ListListingRevisionsItemDiffFromJSON(json: any): ListListingRevisionsItemDiff {
  return ListListingRevisionsItemDiffFromJSONTyped(json, false);
}

export function ListListingRevisionsItemDiffFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingRevisionsItemDiff {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'images': !exists(json, 'images') ? undefined : json['images'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'color': !exists(json, 'color') ? undefined : json['color'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'price': !exists(json, 'price') ? undefined : json['price'],
  };
}

export function ListListingRevisionsItemDiffToJSON(value?: ListListingRevisionsItemDiff | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'brand': value.brand,
    'description': value.description,
    'category': value.category,
    'images': value.images,
    'sku': value.sku,
    'quantity': value.quantity,
    'condition': value.condition,
    'size': value.size,
    'color': value.color,
    'tags': value.tags,
    'title': value.title,
    'price': value.price,
  };
}

