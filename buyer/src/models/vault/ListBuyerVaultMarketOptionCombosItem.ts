import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketOptionCombosItemLegs,
  ListBuyerVaultMarketOptionCombosItemLegsFromJSON,
  ListBuyerVaultMarketOptionCombosItemLegsFromJSONTyped,
  ListBuyerVaultMarketOptionCombosItemLegsToJSON,
} from './ListBuyerVaultMarketOptionCombosItemLegs.ts';

export interface ListBuyerVaultMarketOptionCombosItem {
  id: string;
  venue: ListBuyerVaultMarketOptionCombosItemVenueEnum;
  strategy: string;
  comboKey: string;
  side: ListBuyerVaultMarketOptionCombosItemSideEnum;
  /**
   * The legs as you hold them.
   */
  legs: Array<ListBuyerVaultMarketOptionCombosItemLegs>;
  /**
   * Per combo unit, in your terms: + you pay (a debit), - you receive (a credit).
   */
  netCents: number;
  canonicalPriceCents: number;
  qtyMilli: number;
  filledMilli: number;
  tif: ListBuyerVaultMarketOptionCombosItemTifEnum;
  expiresAt?: string | null;
  status: ListBuyerVaultMarketOptionCombosItemStatusEnum;
  cancelReason?: string | null;
  rollOfPositionId?: string | null;
  clientOrderId?: string | null;
  holderAccountId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export enum ListBuyerVaultMarketOptionCombosItemVenueEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}/**
*/
export enum ListBuyerVaultMarketOptionCombosItemSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum ListBuyerVaultMarketOptionCombosItemTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc'
}/**
*/
export enum ListBuyerVaultMarketOptionCombosItemStatusEnum {
  Cancelled = 'cancelled',
  Rejected = 'rejected',
  Filled = 'filled',
  Working = 'working',
  PartiallyFilled = 'partially_filled'
}

export function ListBuyerVaultMarketOptionCombosItemFromJSON(json: any): ListBuyerVaultMarketOptionCombosItem {
  return ListBuyerVaultMarketOptionCombosItemFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketOptionCombosItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketOptionCombosItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'venue': json['venue'],
    'strategy': json['strategy'],
    'comboKey': json['comboKey'],
    'side': json['side'],
    'legs': ((json['legs'] as Array<any>).map(ListBuyerVaultMarketOptionCombosItemLegsFromJSON)),
    'netCents': json['netCents'],
    'canonicalPriceCents': json['canonicalPriceCents'],
    'qtyMilli': json['qtyMilli'],
    'filledMilli': json['filledMilli'],
    'tif': json['tif'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'status': json['status'],
    'cancelReason': !exists(json, 'cancelReason') ? undefined : json['cancelReason'],
    'rollOfPositionId': !exists(json, 'rollOfPositionId') ? undefined : json['rollOfPositionId'],
    'clientOrderId': !exists(json, 'clientOrderId') ? undefined : json['clientOrderId'],
    'holderAccountId': !exists(json, 'holderAccountId') ? undefined : json['holderAccountId'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListBuyerVaultMarketOptionCombosItemToJSON(value?: ListBuyerVaultMarketOptionCombosItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'venue': value.venue,
    'strategy': value.strategy,
    'comboKey': value.comboKey,
    'side': value.side,
    'legs': ((value.legs as Array<any>).map(ListBuyerVaultMarketOptionCombosItemLegsToJSON)),
    'netCents': value.netCents,
    'canonicalPriceCents': value.canonicalPriceCents,
    'qtyMilli': value.qtyMilli,
    'filledMilli': value.filledMilli,
    'tif': value.tif,
    'expiresAt': value.expiresAt,
    'status': value.status,
    'cancelReason': value.cancelReason,
    'rollOfPositionId': value.rollOfPositionId,
    'clientOrderId': value.clientOrderId,
    'holderAccountId': value.holderAccountId,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

