import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerAgentSessionActResponseQuoteLayaway,
  CreateBuyerAgentSessionActResponseQuoteLayawayFromJSON,
  CreateBuyerAgentSessionActResponseQuoteLayawayFromJSONTyped,
  CreateBuyerAgentSessionActResponseQuoteLayawayToJSON,
} from './CreateBuyerAgentSessionActResponseQuoteLayaway.ts';
import {
  CreateBuyerAgentSessionActResponseQuotePriceCheck,
  CreateBuyerAgentSessionActResponseQuotePriceCheckFromJSON,
  CreateBuyerAgentSessionActResponseQuotePriceCheckFromJSONTyped,
  CreateBuyerAgentSessionActResponseQuotePriceCheckToJSON,
} from './CreateBuyerAgentSessionActResponseQuotePriceCheck.ts';
import {
  CreateBuyerAgentSessionActResponseQuoteProtectionPlans,
  CreateBuyerAgentSessionActResponseQuoteProtectionPlansFromJSON,
  CreateBuyerAgentSessionActResponseQuoteProtectionPlansFromJSONTyped,
  CreateBuyerAgentSessionActResponseQuoteProtectionPlansToJSON,
} from './CreateBuyerAgentSessionActResponseQuoteProtectionPlans.ts';
import {
  ForOccasion,
  ForOccasionFromJSON,
  ForOccasionFromJSONTyped,
  ForOccasionToJSON,
} from '../common/ForOccasion.ts';

export interface CreateBuyerAgentSessionActResponseQuote {
  kind: CreateBuyerAgentSessionActResponseQuoteKindEnum;
  slug: string;
  title: string;
  thumbnail?: string | null;
  /**
   * Buy: the quoted delivered total; offer: the amount offered.
   */
  totalCents: number;
  itemsCents?: number | null;
  shippingCents?: number | null;
  taxCents?: number | null;
  /**
   * "Visa •••• 4242" — the saved card that will be charged.
   */
  cardLabel?: string | null;
  paymentMethodId?: string | null;
  /**
   * "Jane Doe, Austin TX" — where it ships.
   */
  shipTo?: string | null;
  /**
   * No saved card / address: finish at the normal checkout instead.
   */
  checkoutPath?: string | null;
  /**
   * Crossly Bucks this purchase earns (base rate plus the buyer's boosts; card-paid cents only).
   */
  bucksCents?: number | null;
  /**
   * Price protection: a drop within this many days comes back as Bucks, automatically.
   */
  priceProtectionDays?: number | null;
  /**
   * Optional protection plans the insurer offers for this item (pick one at confirm).
   */
  protectionPlans?: Array<CreateBuyerAgentSessionActResponseQuoteProtectionPlans> | null;
  layaway?: CreateBuyerAgentSessionActResponseQuoteLayaway | null;
  gift?: ForOccasion | null;
  /**
   * Offer: the amount was suggested from real sales, not typed by the buyer.
   */
  suggested?: boolean | null;
  priceCheck?: CreateBuyerAgentSessionActResponseQuotePriceCheck | null;
}

export enum CreateBuyerAgentSessionActResponseQuoteKindEnum {
  Offer = 'offer',
  Buy = 'buy'
}

export function CreateBuyerAgentSessionActResponseQuoteFromJSON(json: any): CreateBuyerAgentSessionActResponseQuote {
  return CreateBuyerAgentSessionActResponseQuoteFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionActResponseQuoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionActResponseQuote {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'slug': json['slug'],
    'title': json['title'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'totalCents': json['totalCents'],
    'itemsCents': !exists(json, 'itemsCents') ? undefined : json['itemsCents'],
    'shippingCents': !exists(json, 'shippingCents') ? undefined : json['shippingCents'],
    'taxCents': !exists(json, 'taxCents') ? undefined : json['taxCents'],
    'cardLabel': !exists(json, 'cardLabel') ? undefined : json['cardLabel'],
    'paymentMethodId': !exists(json, 'paymentMethodId') ? undefined : json['paymentMethodId'],
    'shipTo': !exists(json, 'shipTo') ? undefined : json['shipTo'],
    'checkoutPath': !exists(json, 'checkoutPath') ? undefined : json['checkoutPath'],
    'bucksCents': !exists(json, 'bucksCents') ? undefined : json['bucksCents'],
    'priceProtectionDays': !exists(json, 'priceProtectionDays') ? undefined : json['priceProtectionDays'],
    'protectionPlans': !exists(json, 'protectionPlans') ? undefined : (json['protectionPlans'] === null ? null : (json['protectionPlans'] as Array<any>).map(CreateBuyerAgentSessionActResponseQuoteProtectionPlansFromJSON)),
    'layaway': !exists(json, 'layaway') ? undefined : CreateBuyerAgentSessionActResponseQuoteLayawayFromJSON(json['layaway']),
    'gift': !exists(json, 'gift') ? undefined : ForOccasionFromJSON(json['gift']),
    'suggested': !exists(json, 'suggested') ? undefined : json['suggested'],
    'priceCheck': !exists(json, 'priceCheck') ? undefined : CreateBuyerAgentSessionActResponseQuotePriceCheckFromJSON(json['priceCheck']),
  };
}

export function CreateBuyerAgentSessionActResponseQuoteToJSON(value?: CreateBuyerAgentSessionActResponseQuote | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'slug': value.slug,
    'title': value.title,
    'thumbnail': value.thumbnail,
    'totalCents': value.totalCents,
    'itemsCents': value.itemsCents,
    'shippingCents': value.shippingCents,
    'taxCents': value.taxCents,
    'cardLabel': value.cardLabel,
    'paymentMethodId': value.paymentMethodId,
    'shipTo': value.shipTo,
    'checkoutPath': value.checkoutPath,
    'bucksCents': value.bucksCents,
    'priceProtectionDays': value.priceProtectionDays,
    'protectionPlans': value.protectionPlans === undefined ? undefined : (value.protectionPlans === null ? null : (value.protectionPlans as Array<any>).map(CreateBuyerAgentSessionActResponseQuoteProtectionPlansToJSON)),
    'layaway': CreateBuyerAgentSessionActResponseQuoteLayawayToJSON(value.layaway),
    'gift': ForOccasionToJSON(value.gift),
    'suggested': value.suggested,
    'priceCheck': CreateBuyerAgentSessionActResponseQuotePriceCheckToJSON(value.priceCheck),
  };
}

