import { exists, mapValues } from '../../runtime.ts';
export interface UpdateProductFeedItemRequest {
  title?: string | null;
  description?: string | null;
  brand?: string | null;
  gtin?: string | null;
  mpn?: string | null;
  googleProductCategory?: string | null;
  condition?: UpdateProductFeedItemRequestConditionEnum;
  customLabel0?: string | null;
  customLabel1?: string | null;
  customLabel2?: string | null;
  customLabel3?: string | null;
  customLabel4?: string | null;
}

export enum UpdateProductFeedItemRequestConditionEnum {
  New = 'new',
  Refurbished = 'refurbished',
  Used = 'used'
}

export function UpdateProductFeedItemRequestFromJSON(json: any): UpdateProductFeedItemRequest {
  return UpdateProductFeedItemRequestFromJSONTyped(json, false);
}

export function UpdateProductFeedItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductFeedItemRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'gtin': !exists(json, 'gtin') ? undefined : json['gtin'],
    'mpn': !exists(json, 'mpn') ? undefined : json['mpn'],
    'googleProductCategory': !exists(json, 'googleProductCategory') ? undefined : json['googleProductCategory'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'customLabel0': !exists(json, 'customLabel0') ? undefined : json['customLabel0'],
    'customLabel1': !exists(json, 'customLabel1') ? undefined : json['customLabel1'],
    'customLabel2': !exists(json, 'customLabel2') ? undefined : json['customLabel2'],
    'customLabel3': !exists(json, 'customLabel3') ? undefined : json['customLabel3'],
    'customLabel4': !exists(json, 'customLabel4') ? undefined : json['customLabel4'],
  };
}

export function UpdateProductFeedItemRequestToJSON(value?: UpdateProductFeedItemRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'description': value.description,
    'brand': value.brand,
    'gtin': value.gtin,
    'mpn': value.mpn,
    'googleProductCategory': value.googleProductCategory,
    'condition': value.condition,
    'customLabel0': value.customLabel0,
    'customLabel1': value.customLabel1,
    'customLabel2': value.customLabel2,
    'customLabel3': value.customLabel3,
    'customLabel4': value.customLabel4,
  };
}

