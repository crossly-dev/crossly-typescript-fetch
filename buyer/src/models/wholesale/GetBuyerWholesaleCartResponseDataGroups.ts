import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerWholesaleCartResponseDataGroupsCheckout,
  GetBuyerWholesaleCartResponseDataGroupsCheckoutFromJSON,
  GetBuyerWholesaleCartResponseDataGroupsCheckoutFromJSONTyped,
  GetBuyerWholesaleCartResponseDataGroupsCheckoutToJSON,
} from './GetBuyerWholesaleCartResponseDataGroupsCheckout.ts';
import {
  GetBuyerWholesaleCartResponseDataGroupsMinimum,
  GetBuyerWholesaleCartResponseDataGroupsMinimumFromJSON,
  GetBuyerWholesaleCartResponseDataGroupsMinimumFromJSONTyped,
  GetBuyerWholesaleCartResponseDataGroupsMinimumToJSON,
} from './GetBuyerWholesaleCartResponseDataGroupsMinimum.ts';

export interface GetBuyerWholesaleCartResponseDataGroups {
  sellerUserId: string;
  sellerName?: string | null;
  /**
   * Any line here trades under a catalog (otherwise it is a retail group and nothing below applies).
   */
  trade: boolean;
  lineIds: Array<string>;
  /**
   * The group's lines as order-sheet lines ("Save as order sheet" posts these).
   */
  sheetLines: Array<{ [key: string]: any; }>;
  subtotalCents: number;
  minimum: GetBuyerWholesaleCartResponseDataGroupsMinimum;
  violations: Array<{ [key: string]: any; }>;
  poReference?: string | null;
  quoteLockedLineIds: Array<string>;
  checkout: GetBuyerWholesaleCartResponseDataGroupsCheckout;
}

export function GetBuyerWholesaleCartResponseDataGroupsFromJSON(json: any): GetBuyerWholesaleCartResponseDataGroups {
  return GetBuyerWholesaleCartResponseDataGroupsFromJSONTyped(json, false);
}

export function GetBuyerWholesaleCartResponseDataGroupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCartResponseDataGroups {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellerUserId': json['sellerUserId'],
    'sellerName': !exists(json, 'sellerName') ? undefined : json['sellerName'],
    'trade': json['trade'],
    'lineIds': json['lineIds'],
    'sheetLines': json['sheetLines'],
    'subtotalCents': json['subtotalCents'],
    'minimum': GetBuyerWholesaleCartResponseDataGroupsMinimumFromJSON(json['minimum']),
    'violations': json['violations'],
    'poReference': !exists(json, 'poReference') ? undefined : json['poReference'],
    'quoteLockedLineIds': json['quoteLockedLineIds'],
    'checkout': GetBuyerWholesaleCartResponseDataGroupsCheckoutFromJSON(json['checkout']),
  };
}

export function GetBuyerWholesaleCartResponseDataGroupsToJSON(value?: GetBuyerWholesaleCartResponseDataGroups | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sellerUserId': value.sellerUserId,
    'sellerName': value.sellerName,
    'trade': value.trade,
    'lineIds': value.lineIds,
    'sheetLines': value.sheetLines,
    'subtotalCents': value.subtotalCents,
    'minimum': GetBuyerWholesaleCartResponseDataGroupsMinimumToJSON(value.minimum),
    'violations': value.violations,
    'poReference': value.poReference,
    'quoteLockedLineIds': value.quoteLockedLineIds,
    'checkout': GetBuyerWholesaleCartResponseDataGroupsCheckoutToJSON(value.checkout),
  };
}

