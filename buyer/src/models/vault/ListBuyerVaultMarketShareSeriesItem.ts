import { exists } from '../../runtime.ts';
import { ListBuyerVaultMarketShareSeriesItemMine, ListBuyerVaultMarketShareSeriesItemMineFromJSON, ListBuyerVaultMarketShareSeriesItemMineToJSON } from './ListBuyerVaultMarketShareSeriesItemMine.ts';
import { ListBuyerVaultMarketShareSeriesItemRights, ListBuyerVaultMarketShareSeriesItemRightsFromJSON, ListBuyerVaultMarketShareSeriesItemRightsToJSON } from './ListBuyerVaultMarketShareSeriesItemRights.ts';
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'code': json['code'],
		'status': json['status'],
		'statusText': json['statusText'],
		'venue': json['venue'],
		'practice': json['practice'],
		'bookKey': json['bookKey'],
		'vaultItemId': json['vaultItemId'] ?? undefined,
		'title': json['title'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'issuer': json['issuer'] ?? undefined,
		'offeringRef': json['offeringRef'] ?? undefined,
		'totalShares': json['totalShares'],
		'priceCents': json['priceCents'],
		'retainedShares': json['retainedShares'],
		'offeredShares': json['offeredShares'],
		'minRaiseShares': json['minRaiseShares'],
		'soldShares': json['soldShares'],
		'reserveCents': json['reserveCents'],
		'markAtOfferingCents': json['markAtOfferingCents'],
		'markQuality': json['markQuality'] ?? undefined,
		'tier': json['tier'] ?? undefined,
		'valuationStatementId': json['valuationStatementId'] ?? undefined,
		'valuationHash': json['valuationHash'] ?? undefined,
		'offeringOpensAt': json['offeringOpensAt'] ?? undefined,
		'offeringDeadline': json['offeringDeadline'] ?? undefined,
		'closedAt': json['closedAt'] ?? undefined,
		'lockupEndsAt': json['lockupEndsAt'] ?? undefined,
		'tradingSince': json['tradingSince'] ?? undefined,
		'lastPriceCents': json['lastPriceCents'] ?? undefined,
		'lastTradeAt': json['lastTradeAt'] ?? undefined,
		'impliedItemValueCents': json['impliedItemValueCents'] ?? undefined,
		'quality': json['quality'],
		'usableForRisk': json['usableForRisk'],
		'impliedLabel': json['impliedLabel'],
		'halted': json['halted'],
		'storageAccruedCents': json['storageAccruedCents'],
		'insuranceAccruedCents': json['insuranceAccruedCents'],
		'exitKind': json['exitKind'] ?? undefined,
		'exitCents': json['exitCents'] ?? undefined,
		'woundUpAt': json['woundUpAt'] ?? undefined,
		'failedReason': json['failedReason'] ?? undefined,
		'mine': !exists(json, 'mine') ? undefined : ListBuyerVaultMarketShareSeriesItemMineFromJSON(json['mine']),
		'rights': ListBuyerVaultMarketShareSeriesItemRightsFromJSON(json['rights']),
		'href': json['href'],
		'dropAt': json['dropAt'] ?? undefined,
		'allocationMode': json['allocationMode'],
		'perPersonCapShares': json['perPersonCapShares'] ?? undefined,
		'allocationWindowEndsAt': json['allocationWindowEndsAt'] ?? undefined,
		'allocatedAt': json['allocatedAt'] ?? undefined,
		'tradingMode': json['tradingMode'],
		'holderCount': json['holderCount'] ?? undefined,
		'isOriginator': json['isOriginator'],
		'canPostUpdates': json['canPostUpdates'],
	};
}
export function ListBuyerVaultMarketShareSeriesItemToJSON(value?: ListBuyerVaultMarketShareSeriesItem | null): any {
	if (value == null) return value;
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
