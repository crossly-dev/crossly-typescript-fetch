import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketGradingOrderResponseOrderCards,
  GetVaultMarketGradingOrderResponseOrderCardsFromJSON,
  GetVaultMarketGradingOrderResponseOrderCardsFromJSONTyped,
  GetVaultMarketGradingOrderResponseOrderCardsToJSON,
} from './GetVaultMarketGradingOrderResponseOrderCards.ts';
import {
  GetVaultMarketGradingOrderResponseOrderCosts,
  GetVaultMarketGradingOrderResponseOrderCostsFromJSON,
  GetVaultMarketGradingOrderResponseOrderCostsFromJSONTyped,
  GetVaultMarketGradingOrderResponseOrderCostsToJSON,
} from './GetVaultMarketGradingOrderResponseOrderCosts.ts';
import {
  GetVaultMarketGradingOrderResponseOrderTimeline,
  GetVaultMarketGradingOrderResponseOrderTimelineFromJSON,
  GetVaultMarketGradingOrderResponseOrderTimelineFromJSONTyped,
  GetVaultMarketGradingOrderResponseOrderTimelineToJSON,
} from './GetVaultMarketGradingOrderResponseOrderTimeline.ts';
import {
  GetVaultMarketGradingOrderResponseOrderTracking,
  GetVaultMarketGradingOrderResponseOrderTrackingFromJSON,
  GetVaultMarketGradingOrderResponseOrderTrackingFromJSONTyped,
  GetVaultMarketGradingOrderResponseOrderTrackingToJSON,
} from './GetVaultMarketGradingOrderResponseOrderTracking.ts';

export interface GetVaultMarketGradingOrderResponseOrder {
  timeline: Array<GetVaultMarketGradingOrderResponseOrderTimeline>;
  costs: GetVaultMarketGradingOrderResponseOrderCosts;
  addOns: Array<string>;
  note?: string | null;
  tracking: GetVaultMarketGradingOrderResponseOrderTracking;
  cards: Array<GetVaultMarketGradingOrderResponseOrderCards>;
  canPay: boolean;
  canCancel: boolean;
  id: string;
  number: string;
  status: GetVaultMarketGradingOrderResponseOrderStatusEnum;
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

export enum GetVaultMarketGradingOrderResponseOrderStatusEnum {
  Draft = 'draft',
  Grading = 'grading',
  Cancelled = 'cancelled',
  Paid = 'paid',
  Received = 'received',
  Graded = 'graded',
  Returned = 'returned',
  ShippedToGrader = 'shipped_to_grader'
}

export function GetVaultMarketGradingOrderResponseOrderFromJSON(json: any): GetVaultMarketGradingOrderResponseOrder {
  return GetVaultMarketGradingOrderResponseOrderFromJSONTyped(json, false);
}

export function GetVaultMarketGradingOrderResponseOrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingOrderResponseOrder {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'timeline': ((json['timeline'] as Array<any>).map(GetVaultMarketGradingOrderResponseOrderTimelineFromJSON)),
    'costs': GetVaultMarketGradingOrderResponseOrderCostsFromJSON(json['costs']),
    'addOns': json['addOns'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'tracking': GetVaultMarketGradingOrderResponseOrderTrackingFromJSON(json['tracking']),
    'cards': ((json['cards'] as Array<any>).map(GetVaultMarketGradingOrderResponseOrderCardsFromJSON)),
    'canPay': json['canPay'],
    'canCancel': json['canCancel'],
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

export function GetVaultMarketGradingOrderResponseOrderToJSON(value?: GetVaultMarketGradingOrderResponseOrder | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'timeline': ((value.timeline as Array<any>).map(GetVaultMarketGradingOrderResponseOrderTimelineToJSON)),
    'costs': GetVaultMarketGradingOrderResponseOrderCostsToJSON(value.costs),
    'addOns': value.addOns,
    'note': value.note,
    'tracking': GetVaultMarketGradingOrderResponseOrderTrackingToJSON(value.tracking),
    'cards': ((value.cards as Array<any>).map(GetVaultMarketGradingOrderResponseOrderCardsToJSON)),
    'canPay': value.canPay,
    'canCancel': value.canCancel,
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

