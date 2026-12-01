import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerAgentSessionActResponseQuotePriceCheck,
  CreateBuyerAgentSessionActResponseQuotePriceCheckFromJSON,
  CreateBuyerAgentSessionActResponseQuotePriceCheckFromJSONTyped,
  CreateBuyerAgentSessionActResponseQuotePriceCheckToJSON,
} from './CreateBuyerAgentSessionActResponseQuotePriceCheck.ts';

export interface CreateBuyerAgentSessionTurnResponseOptions {
  n: number;
  slug: string;
  title: string;
  priceCents: number;
  salePriceCents?: number | null;
  compareAtCents?: number | null;
  thumbnail?: string | null;
  brand?: string | null;
  condition?: string | null;
  size?: string | null;
  sellerDisplayName?: string | null;
  facts: Array<string>;
  reason: string;
  priceCheck?: CreateBuyerAgentSessionActResponseQuotePriceCheck | null;
  /**
   * The world object it stands as, and the seller's public shop room (world-picks.ts).
   */
  model?: string | null;
  shopSlug?: string | null;
}

export function CreateBuyerAgentSessionTurnResponseOptionsFromJSON(json: any): CreateBuyerAgentSessionTurnResponseOptions {
  return CreateBuyerAgentSessionTurnResponseOptionsFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionTurnResponseOptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionTurnResponseOptions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'n': json['n'],
    'slug': json['slug'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'salePriceCents': !exists(json, 'salePriceCents') ? undefined : json['salePriceCents'],
    'compareAtCents': !exists(json, 'compareAtCents') ? undefined : json['compareAtCents'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'sellerDisplayName': !exists(json, 'sellerDisplayName') ? undefined : json['sellerDisplayName'],
    'facts': json['facts'],
    'reason': json['reason'],
    'priceCheck': !exists(json, 'priceCheck') ? undefined : CreateBuyerAgentSessionActResponseQuotePriceCheckFromJSON(json['priceCheck']),
    'model': !exists(json, 'model') ? undefined : json['model'],
    'shopSlug': !exists(json, 'shopSlug') ? undefined : json['shopSlug'],
  };
}

export function CreateBuyerAgentSessionTurnResponseOptionsToJSON(value?: CreateBuyerAgentSessionTurnResponseOptions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'n': value.n,
    'slug': value.slug,
    'title': value.title,
    'priceCents': value.priceCents,
    'salePriceCents': value.salePriceCents,
    'compareAtCents': value.compareAtCents,
    'thumbnail': value.thumbnail,
    'brand': value.brand,
    'condition': value.condition,
    'size': value.size,
    'sellerDisplayName': value.sellerDisplayName,
    'facts': value.facts,
    'reason': value.reason,
    'priceCheck': CreateBuyerAgentSessionActResponseQuotePriceCheckToJSON(value.priceCheck),
    'model': value.model,
    'shopSlug': value.shopSlug,
  };
}

