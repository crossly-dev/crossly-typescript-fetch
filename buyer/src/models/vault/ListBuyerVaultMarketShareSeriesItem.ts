import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketShareSeriesItemMine,
  ListBuyerVaultMarketShareSeriesItemMineFromJSON,
  ListBuyerVaultMarketShareSeriesItemMineFromJSONTyped,
  ListBuyerVaultMarketShareSeriesItemMineToJSON,
} from './ListBuyerVaultMarketShareSeriesItemMine.ts';
import {
  ListBuyerVaultMarketShareSeriesItemRights,
  ListBuyerVaultMarketShareSeriesItemRightsFromJSON,
  ListBuyerVaultMarketShareSeriesItemRightsFromJSONTyped,
  ListBuyerVaultMarketShareSeriesItemRightsToJSON,
} from './ListBuyerVaultMarketShareSeriesItemRights.ts';

export interface ListBuyerVaultMarketShareSeriesItem {
  id: string;
  code: string;
  status: ListBuyerVaultMarketShareSeriesItemStatusEnum;
  statusText: string;
  venue: string;
  practice: boolean;
  bookKey: string;
  vaultItemId?: string | null;
  title?: string | null;
  label?: string | null;
  imageUrl?: string | null;
  issuer?: string | null;
  offeringRef?: string | null;
  totalShares: number;
  priceCents: number;
  retainedShares: number;
  offeredShares: number;
  minRaiseShares: number;
  soldShares: number;
  reserveCents: number;
  markAtOfferingCents: number;
  markQuality?: string | null;
  tier?: string | null;
  valuationStatementId?: string | null;
  valuationHash?: string | null;
  offeringOpensAt?: string | null;
  offeringDeadline?: string | null;
  closedAt?: string | null;
  lockupEndsAt?: string | null;
  tradingSince?: string | null;
  lastPriceCents?: number | null;
  lastTradeAt?: string | null;
  impliedItemValueCents?: number | null;
  quality: string;
  usableForRisk: boolean;
  impliedLabel: string;
  halted: boolean;
  storageAccruedCents: number;
  insuranceAccruedCents: number;
  exitKind?: string | null;
  exitCents?: number | null;
  woundUpAt?: string | null;
  failedReason?: string | null;
  mine?: ListBuyerVaultMarketShareSeriesItemMine | null;
  rights: ListBuyerVaultMarketShareSeriesItemRights;
  href: string;
  dropAt?: string | null;
  allocationMode: ListBuyerVaultMarketShareSeriesItemAllocationModeEnum;
  perPersonCapShares?: number | null;
  allocationWindowEndsAt?: string | null;
  allocatedAt?: string | null;
  tradingMode: ListBuyerVaultMarketShareSeriesItemTradingModeEnum;
  holderCount?: number | null;
  isOriginator: boolean;
  canPostUpdates: boolean;
}

export enum ListBuyerVaultMarketShareSeriesItemStatusEnum {
  Trading = 'trading',
  Proposed = 'proposed',
  Failed = 'failed',
  Qualifying = 'qualifying',
  Offering = 'offering',
  Closing = 'closing',
  Lockup = 'lockup',
  ExitPending = 'exit_pending',
  WoundUp = 'wound_up'
}/**
*/
export enum ListBuyerVaultMarketShareSeriesItemAllocationModeEnum {
  Fcfs = 'fcfs',
  ProRata = 'pro_rata',
  Lottery = 'lottery'
}/**
*/
export enum ListBuyerVaultMarketShareSeriesItemTradingModeEnum {
  Continuous = 'continuous',
  Windows = 'windows'
}

export function ListBuyerVaultMarketShareSeriesItemFromJSON(json: any): ListBuyerVaultMarketShareSeriesItem {
  return ListBuyerVaultMarketShareSeriesItemFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketShareSeriesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareSeriesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'code': json['code'],
    'status': json['status'],
    'statusText': json['statusText'],
    'venue': json['venue'],
    'practice': json['practice'],
    'bookKey': json['bookKey'],
    'vaultItemId': !exists(json, 'vaultItemId') ? undefined : json['vaultItemId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'issuer': !exists(json, 'issuer') ? undefined : json['issuer'],
    'offeringRef': !exists(json, 'offeringRef') ? undefined : json['offeringRef'],
    'totalShares': json['totalShares'],
    'priceCents': json['priceCents'],
    'retainedShares': json['retainedShares'],
    'offeredShares': json['offeredShares'],
    'minRaiseShares': json['minRaiseShares'],
    'soldShares': json['soldShares'],
    'reserveCents': json['reserveCents'],
    'markAtOfferingCents': json['markAtOfferingCents'],
    'markQuality': !exists(json, 'markQuality') ? undefined : json['markQuality'],
    'tier': !exists(json, 'tier') ? undefined : json['tier'],
    'valuationStatementId': !exists(json, 'valuationStatementId') ? undefined : json['valuationStatementId'],
    'valuationHash': !exists(json, 'valuationHash') ? undefined : json['valuationHash'],
    'offeringOpensAt': !exists(json, 'offeringOpensAt') ? undefined : json['offeringOpensAt'],
    'offeringDeadline': !exists(json, 'offeringDeadline') ? undefined : json['offeringDeadline'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
    'lockupEndsAt': !exists(json, 'lockupEndsAt') ? undefined : json['lockupEndsAt'],
    'tradingSince': !exists(json, 'tradingSince') ? undefined : json['tradingSince'],
    'lastPriceCents': !exists(json, 'lastPriceCents') ? undefined : json['lastPriceCents'],
    'lastTradeAt': !exists(json, 'lastTradeAt') ? undefined : json['lastTradeAt'],
    'impliedItemValueCents': !exists(json, 'impliedItemValueCents') ? undefined : json['impliedItemValueCents'],
    'quality': json['quality'],
    'usableForRisk': json['usableForRisk'],
    'impliedLabel': json['impliedLabel'],
    'halted': json['halted'],
    'storageAccruedCents': json['storageAccruedCents'],
    'insuranceAccruedCents': json['insuranceAccruedCents'],
    'exitKind': !exists(json, 'exitKind') ? undefined : json['exitKind'],
    'exitCents': !exists(json, 'exitCents') ? undefined : json['exitCents'],
    'woundUpAt': !exists(json, 'woundUpAt') ? undefined : json['woundUpAt'],
    'failedReason': !exists(json, 'failedReason') ? undefined : json['failedReason'],
    'mine': !exists(json, 'mine') ? undefined : ListBuyerVaultMarketShareSeriesItemMineFromJSON(json['mine']),
    'rights': ListBuyerVaultMarketShareSeriesItemRightsFromJSON(json['rights']),
    'href': json['href'],
    'dropAt': !exists(json, 'dropAt') ? undefined : json['dropAt'],
    'allocationMode': json['allocationMode'],
    'perPersonCapShares': !exists(json, 'perPersonCapShares') ? undefined : json['perPersonCapShares'],
    'allocationWindowEndsAt': !exists(json, 'allocationWindowEndsAt') ? undefined : json['allocationWindowEndsAt'],
    'allocatedAt': !exists(json, 'allocatedAt') ? undefined : json['allocatedAt'],
    'tradingMode': json['tradingMode'],
    'holderCount': !exists(json, 'holderCount') ? undefined : json['holderCount'],
    'isOriginator': json['isOriginator'],
    'canPostUpdates': json['canPostUpdates'],
  };
}

export function ListBuyerVaultMarketShareSeriesItemToJSON(value?: ListBuyerVaultMarketShareSeriesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'code': value.code,
    'status': value.status,
    'statusText': value.statusText,
    'venue': value.venue,
    'practice': value.practice,
    'bookKey': value.bookKey,
    'vaultItemId': value.vaultItemId,
    'title': value.title,
    'label': value.label,
    'imageUrl': value.imageUrl,
    'issuer': value.issuer,
    'offeringRef': value.offeringRef,
    'totalShares': value.totalShares,
    'priceCents': value.priceCents,
    'retainedShares': value.retainedShares,
    'offeredShares': value.offeredShares,
    'minRaiseShares': value.minRaiseShares,
    'soldShares': value.soldShares,
    'reserveCents': value.reserveCents,
    'markAtOfferingCents': value.markAtOfferingCents,
    'markQuality': value.markQuality,
    'tier': value.tier,
    'valuationStatementId': value.valuationStatementId,
    'valuationHash': value.valuationHash,
    'offeringOpensAt': value.offeringOpensAt,
    'offeringDeadline': value.offeringDeadline,
    'closedAt': value.closedAt,
    'lockupEndsAt': value.lockupEndsAt,
    'tradingSince': value.tradingSince,
    'lastPriceCents': value.lastPriceCents,
    'lastTradeAt': value.lastTradeAt,
    'impliedItemValueCents': value.impliedItemValueCents,
    'quality': value.quality,
    'usableForRisk': value.usableForRisk,
    'impliedLabel': value.impliedLabel,
    'halted': value.halted,
    'storageAccruedCents': value.storageAccruedCents,
    'insuranceAccruedCents': value.insuranceAccruedCents,
    'exitKind': value.exitKind,
    'exitCents': value.exitCents,
    'woundUpAt': value.woundUpAt,
    'failedReason': value.failedReason,
    'mine': ListBuyerVaultMarketShareSeriesItemMineToJSON(value.mine),
    'rights': ListBuyerVaultMarketShareSeriesItemRightsToJSON(value.rights),
    'href': value.href,
    'dropAt': value.dropAt,
    'allocationMode': value.allocationMode,
    'perPersonCapShares': value.perPersonCapShares,
    'allocationWindowEndsAt': value.allocationWindowEndsAt,
    'allocatedAt': value.allocatedAt,
    'tradingMode': value.tradingMode,
    'holderCount': value.holderCount,
    'isOriginator': value.isOriginator,
    'canPostUpdates': value.canPostUpdates,
  };
}

