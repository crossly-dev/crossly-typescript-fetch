import { exists, mapValues } from '../../runtime.ts';
import {
  ListPromoRulesItemRewardTiers,
  ListPromoRulesItemRewardTiersFromJSON,
  ListPromoRulesItemRewardTiersFromJSONTyped,
  ListPromoRulesItemRewardTiersToJSON,
} from './ListPromoRulesItemRewardTiers.ts';

export interface ListPromoRulesItemReward {
  /**
   * % off, basis points (1000 = 10%). bogo: how much of each free unit comes off (default 10000 = free).
   */
  pctBps?: number | null;
  /**
   * A fixed amount off the eligible items, in cents (tiered_bundle, spend_threshold).
   */
  amountCents?: number | null;
  /**
   * free_gift: the platform listing given free once the conditions are met (one unit of it, when in the cart).
   */
  freeListingId?: string | null;
  /**
   * bogo: free units per qualifying group (buy `minItems - cheapestFreeQty`, get the cheapest `cheapestFreeQty`).
   */
  cheapestFreeQty?: number | null;
  /**
   * free_shipping_threshold: the store's postage comes off.
   */
  shippingFree?: boolean | null;
  /**
   * tiered_bundle: more off as the bundle grows; the highest tier reached wins. Overrides pctBps.
   */
  tiers?: Array<ListPromoRulesItemRewardTiers> | null;
}

export function ListPromoRulesItemRewardFromJSON(json: any): ListPromoRulesItemReward {
  return ListPromoRulesItemRewardFromJSONTyped(json, false);
}

export function ListPromoRulesItemRewardFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPromoRulesItemReward {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pctBps': !exists(json, 'pctBps') ? undefined : json['pctBps'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'freeListingId': !exists(json, 'freeListingId') ? undefined : json['freeListingId'],
    'cheapestFreeQty': !exists(json, 'cheapestFreeQty') ? undefined : json['cheapestFreeQty'],
    'shippingFree': !exists(json, 'shippingFree') ? undefined : json['shippingFree'],
    'tiers': !exists(json, 'tiers') ? undefined : (json['tiers'] === null ? null : (json['tiers'] as Array<any>).map(ListPromoRulesItemRewardTiersFromJSON)),
  };
}

export function ListPromoRulesItemRewardToJSON(value?: ListPromoRulesItemReward | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pctBps': value.pctBps,
    'amountCents': value.amountCents,
    'freeListingId': value.freeListingId,
    'cheapestFreeQty': value.cheapestFreeQty,
    'shippingFree': value.shippingFree,
    'tiers': value.tiers === undefined ? undefined : (value.tiers === null ? null : (value.tiers as Array<any>).map(ListPromoRulesItemRewardTiersToJSON)),
  };
}

