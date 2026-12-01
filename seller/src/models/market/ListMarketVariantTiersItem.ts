import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketVariantTiersItem {
  label: string;
  condition: string;
  /**
   * null = ungraded, which is the tier every pre-grading order sits in.
   */
  gradeKey?: string | null;
  lowestAskCents?: number | null;
  highestBidCents?: number | null;
  openAsks: number;
  openBids: number;
  lastSaleCents?: number | null;
  lastSaleAt?: Date | null;
  tradesCount: number;
}

export function ListMarketVariantTiersItemFromJSON(json: any): ListMarketVariantTiersItem {
  return ListMarketVariantTiersItemFromJSONTyped(json, false);
}

export function ListMarketVariantTiersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketVariantTiersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'condition': json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'lowestAskCents': !exists(json, 'lowestAskCents') ? undefined : json['lowestAskCents'],
    'highestBidCents': !exists(json, 'highestBidCents') ? undefined : json['highestBidCents'],
    'openAsks': json['openAsks'],
    'openBids': json['openBids'],
    'lastSaleCents': !exists(json, 'lastSaleCents') ? undefined : json['lastSaleCents'],
    'lastSaleAt': !exists(json, 'lastSaleAt') ? undefined : (json['lastSaleAt'] === null ? null : new Date(json['lastSaleAt'])),
    'tradesCount': json['tradesCount'],
  };
}

export function ListMarketVariantTiersItemToJSON(value?: ListMarketVariantTiersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
    'lowestAskCents': value.lowestAskCents,
    'highestBidCents': value.highestBidCents,
    'openAsks': value.openAsks,
    'openBids': value.openBids,
    'lastSaleCents': value.lastSaleCents,
    'lastSaleAt': value.lastSaleAt === undefined ? undefined : (value.lastSaleAt === null ? null : value.lastSaleAt.toISOString()),
    'tradesCount': value.tradesCount,
  };
}

