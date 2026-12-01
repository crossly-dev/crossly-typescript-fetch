import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingAiImageRequest {
  listingId?: string | null;
  title?: string | null;
  brand?: string | null;
  model?: string | null;
  color?: any | null;
  material?: string | null;
  size?: string | null;
  condition?: string | null;
  category?: string | null;
  description?: string | null;
  style?: CreateListingAiImageRequestStyleEnum;
  extra?: string | null;
  /**
   * One of the listing's photos on the Crossly CDN; the model keeps that exact item.
   */
  referenceImageUrl?: string | null;
  /**
   * Use this prompt verbatim (e.g. the one /prompt returned, edited by the seller).
   */
  prompt?: string | null;
}

export enum CreateListingAiImageRequestStyleEnum {
  Detail = 'detail',
  Studio = 'studio',
  Lifestyle = 'lifestyle',
  Flatlay = 'flatlay'
}

export function CreateListingAiImageRequestFromJSON(json: any): CreateListingAiImageRequest {
  return CreateListingAiImageRequestFromJSONTyped(json, false);
}

export function CreateListingAiImageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAiImageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'color': !exists(json, 'color') ? undefined : json['color'],
    'material': !exists(json, 'material') ? undefined : json['material'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'style': !exists(json, 'style') ? undefined : json['style'],
    'extra': !exists(json, 'extra') ? undefined : json['extra'],
    'referenceImageUrl': !exists(json, 'referenceImageUrl') ? undefined : json['referenceImageUrl'],
    'prompt': !exists(json, 'prompt') ? undefined : json['prompt'],
  };
}

export function CreateListingAiImageRequestToJSON(value?: CreateListingAiImageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'title': value.title,
    'brand': value.brand,
    'model': value.model,
    'color': value.color,
    'material': value.material,
    'size': value.size,
    'condition': value.condition,
    'category': value.category,
    'description': value.description,
    'style': value.style,
    'extra': value.extra,
    'referenceImageUrl': value.referenceImageUrl,
    'prompt': value.prompt,
  };
}

