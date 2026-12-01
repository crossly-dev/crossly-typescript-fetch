import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerLockonConfirmResponseAlternates {
  storeId: string;
  /**
   * The retailer's hostname, e.g. `rei.com`.
   */
  host: string;
  storeName: string;
  title: string;
  priceCents: number;
  /**
   * Null = UNKNOWN, never free.
   */
  shippingCents?: number | null;
  currency: string;
  condition?: string | null;
  url: string;
  imageUrl?: string | null;
  /**
   * What the buyer gets back, in cents, if they buy through us.
   * 
   * Shown because a cashback figure the buyer cannot see is a figure they have
   * no reason to believe. Derived from the store's rate, never stored per
   * offer — rates change and a copied one goes stale silently.
   */
  buyerCashbackCents: number;
  /**
   * Item + shipping when known; item alone otherwise. See `shippingUnknown`.
   */
  deliveredCents: number;
  shippingUnknown: boolean;
}

export function CreateBuyerLockonConfirmResponseAlternatesFromJSON(json: any): CreateBuyerLockonConfirmResponseAlternates {
  return CreateBuyerLockonConfirmResponseAlternatesFromJSONTyped(json, false);
}

export function CreateBuyerLockonConfirmResponseAlternatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonConfirmResponseAlternates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storeId': json['storeId'],
    'host': json['host'],
    'storeName': json['storeName'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'shippingCents': !exists(json, 'shippingCents') ? undefined : json['shippingCents'],
    'currency': json['currency'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'url': json['url'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'buyerCashbackCents': json['buyerCashbackCents'],
    'deliveredCents': json['deliveredCents'],
    'shippingUnknown': json['shippingUnknown'],
  };
}

export function CreateBuyerLockonConfirmResponseAlternatesToJSON(value?: CreateBuyerLockonConfirmResponseAlternates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storeId': value.storeId,
    'host': value.host,
    'storeName': value.storeName,
    'title': value.title,
    'priceCents': value.priceCents,
    'shippingCents': value.shippingCents,
    'currency': value.currency,
    'condition': value.condition,
    'url': value.url,
    'imageUrl': value.imageUrl,
    'buyerCashbackCents': value.buyerCashbackCents,
    'deliveredCents': value.deliveredCents,
    'shippingUnknown': value.shippingUnknown,
  };
}

