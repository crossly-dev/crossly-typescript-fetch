import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketGradingOrdersItem {
  id: string;
  number: string;
  status: ListVaultMarketGradingOrdersItemStatusEnum;
  statusLabel: string;
  graderSlug: string;
  graderName: string;
  tierSlug: string;
  tierName: string;
  cardCount: number;
  gradedCount: number;
  totalCents: number;
  paidCents: number;
  /**
   * Up to four card pictures, the contents at a glance.
   */
  thumbnails: Array<string>;
  /**
   * Up to three card names.
   */
  titles: Array<string>;
  createdAt: string;
  paidAt?: string | null;
  updatedAt: string;
}

export enum ListVaultMarketGradingOrdersItemStatusEnum {
  Draft = 'draft',
  Grading = 'grading',
  Cancelled = 'cancelled',
  Paid = 'paid',
  Received = 'received',
  Graded = 'graded',
  Returned = 'returned',
  ShippedToGrader = 'shipped_to_grader'
}

export function ListVaultMarketGradingOrdersItemFromJSON(json: any): ListVaultMarketGradingOrdersItem {
  return ListVaultMarketGradingOrdersItemFromJSONTyped(json, false);
}

export function ListVaultMarketGradingOrdersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradingOrdersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'number': json['number'],
    'status': json['status'],
    'statusLabel': json['statusLabel'],
    'graderSlug': json['graderSlug'],
    'graderName': json['graderName'],
    'tierSlug': json['tierSlug'],
    'tierName': json['tierName'],
    'cardCount': json['cardCount'],
    'gradedCount': json['gradedCount'],
    'totalCents': json['totalCents'],
    'paidCents': json['paidCents'],
    'thumbnails': json['thumbnails'],
    'titles': json['titles'],
    'createdAt': json['createdAt'],
    'paidAt': !exists(json, 'paidAt') ? undefined : json['paidAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListVaultMarketGradingOrdersItemToJSON(value?: ListVaultMarketGradingOrdersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'number': value.number,
    'status': value.status,
    'statusLabel': value.statusLabel,
    'graderSlug': value.graderSlug,
    'graderName': value.graderName,
    'tierSlug': value.tierSlug,
    'tierName': value.tierName,
    'cardCount': value.cardCount,
    'gradedCount': value.gradedCount,
    'totalCents': value.totalCents,
    'paidCents': value.paidCents,
    'thumbnails': value.thumbnails,
    'titles': value.titles,
    'createdAt': value.createdAt,
    'paidAt': value.paidAt,
    'updatedAt': value.updatedAt,
  };
}

