import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerMonitorRequestQuery {
  /**
   * Watch ONE listing. Required for back_in_stock — see below.
   */
  slug?: string;
  q?: string;
  brand?: string;
  category?: string;
  condition?: string;
  seller?: string;
  minPriceCents?: number;
  maxPriceCents?: number;
}

export function CreateBuyerMonitorRequestQueryFromJSON(json: any): CreateBuyerMonitorRequestQuery {
  return CreateBuyerMonitorRequestQueryFromJSONTyped(json, false);
}

export function CreateBuyerMonitorRequestQueryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerMonitorRequestQuery {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'q': !exists(json, 'q') ? undefined : json['q'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'seller': !exists(json, 'seller') ? undefined : json['seller'],
    'minPriceCents': !exists(json, 'minPriceCents') ? undefined : json['minPriceCents'],
    'maxPriceCents': !exists(json, 'maxPriceCents') ? undefined : json['maxPriceCents'],
  };
}

export function CreateBuyerMonitorRequestQueryToJSON(value?: CreateBuyerMonitorRequestQuery | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'q': value.q,
    'brand': value.brand,
    'category': value.category,
    'condition': value.condition,
    'seller': value.seller,
    'minPriceCents': value.minPriceCents,
    'maxPriceCents': value.maxPriceCents,
  };
}

