import { exists, mapValues } from '../../runtime.ts';
export interface ListStorefrontConsignmentConsignorsItem {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  payoutMethod: ListStorefrontConsignmentConsignorsItemPayoutMethodEnum;
  /**
   * A Stripe connected account id is on file (the id itself is never sent to a client).
   */
  stripeAccountOnFile: boolean;
  defaultSplitBps: number;
  notes?: string | null;
  archived: boolean;
  createdAt: string;
  items: number;
  activeItems: number;
  soldItems: number;
  /**
   * Gross of the consignor's sold items, cents.
   */
  soldCents: number;
  /**
   * Shares earned (sales + buyouts) minus payouts, cents. Never below zero on screen.
   */
  owedCents: number;
  paidCents: number;
}

export enum ListStorefrontConsignmentConsignorsItemPayoutMethodEnum {
  Manual = 'manual',
  StripeConnectTransfer = 'stripe_connect_transfer'
}

export function ListStorefrontConsignmentConsignorsItemFromJSON(json: any): ListStorefrontConsignmentConsignorsItem {
  return ListStorefrontConsignmentConsignorsItemFromJSONTyped(json, false);
}

export function ListStorefrontConsignmentConsignorsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontConsignmentConsignorsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'phone': !exists(json, 'phone') ? undefined : json['phone'],
    'payoutMethod': json['payoutMethod'],
    'stripeAccountOnFile': json['stripeAccountOnFile'],
    'defaultSplitBps': json['defaultSplitBps'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'archived': json['archived'],
    'createdAt': json['createdAt'],
    'items': json['items'],
    'activeItems': json['activeItems'],
    'soldItems': json['soldItems'],
    'soldCents': json['soldCents'],
    'owedCents': json['owedCents'],
    'paidCents': json['paidCents'],
  };
}

export function ListStorefrontConsignmentConsignorsItemToJSON(value?: ListStorefrontConsignmentConsignorsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'email': value.email,
    'phone': value.phone,
    'payoutMethod': value.payoutMethod,
    'stripeAccountOnFile': value.stripeAccountOnFile,
    'defaultSplitBps': value.defaultSplitBps,
    'notes': value.notes,
    'archived': value.archived,
    'createdAt': value.createdAt,
    'items': value.items,
    'activeItems': value.activeItems,
    'soldItems': value.soldItems,
    'soldCents': value.soldCents,
    'owedCents': value.owedCents,
    'paidCents': value.paidCents,
  };
}

