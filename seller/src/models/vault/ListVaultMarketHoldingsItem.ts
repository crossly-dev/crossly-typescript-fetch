import { exists } from '../../runtime.ts';
import { ListVaultMarketHoldingsItemActions, ListVaultMarketHoldingsItemActionsFromJSON, ListVaultMarketHoldingsItemActionsToJSON } from './ListVaultMarketHoldingsItemActions.ts';
import { ListVaultMarketHoldingsItemDeposit, ListVaultMarketHoldingsItemDepositFromJSON, ListVaultMarketHoldingsItemDepositToJSON } from './ListVaultMarketHoldingsItemDeposit.ts';
export interface ListVaultMarketHoldingsItem {
	id: string;
	status: string;
	/** What is really going on (lent, pledged, in_grading…), else the status. */
	situation: string;
	past: boolean;
	source: string;
	name?: string | null;
	imageUrl?: string | null;
	variantLabel?: string | null;
	condition: string;
	gradeKey?: string | null;
	bookKey?: string | null;
	location?: string | null;
	valueCents?: number | null;
	valueSource: ListVaultMarketHoldingsItemValueSourceEnum;
	markCents?: number | null;
	lastSaleCents?: number | null;
	declaredValueCents?: number | null;
	insuredValueCents?: number | null;
	storageAccruedCents: number;
	askPriceCents?: number | null;
	earlyWithdrawFeeCents: number;
	withdrawSpeed?: string | null;
	withdrawTracking?: string | null;
	receivedAt?: string | null;
	createdAt: string;
	updatedAt: string;
	deposit?: ListVaultMarketHoldingsItemDeposit | null;
	/**
	 * The seller's inventory item for this unit (p5-13: a holding opens its item page): the one it was sent in from,	 * else the one it got when it was bought on the book (migration 1496). 1496 backfilled older units.
	 */
	inventoryItemId?: string | null;
	actions: ListVaultMarketHoldingsItemActions;
}
export enum ListVaultMarketHoldingsItemValueSourceEnum {
	None = 'none',
	LastSale = 'last_sale',
	Mark = 'mark',
	Declared = 'declared'
}
export function ListVaultMarketHoldingsItemFromJSON(json: any): ListVaultMarketHoldingsItem {
	return ListVaultMarketHoldingsItemFromJSONTyped(json, false);
}
export function ListVaultMarketHoldingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketHoldingsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'situation': json['situation'],
		'past': json['past'],
		'source': json['source'],
		'name': json['name'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'variantLabel': json['variantLabel'] ?? undefined,
		'condition': json['condition'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'bookKey': json['bookKey'] ?? undefined,
		'location': json['location'] ?? undefined,
		'valueCents': json['valueCents'] ?? undefined,
		'valueSource': json['valueSource'],
		'markCents': json['markCents'] ?? undefined,
		'lastSaleCents': json['lastSaleCents'] ?? undefined,
		'declaredValueCents': json['declaredValueCents'] ?? undefined,
		'insuredValueCents': json['insuredValueCents'] ?? undefined,
		'storageAccruedCents': json['storageAccruedCents'],
		'askPriceCents': json['askPriceCents'] ?? undefined,
		'earlyWithdrawFeeCents': json['earlyWithdrawFeeCents'],
		'withdrawSpeed': json['withdrawSpeed'] ?? undefined,
		'withdrawTracking': json['withdrawTracking'] ?? undefined,
		'receivedAt': json['receivedAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'deposit': !exists(json, 'deposit') ? undefined : ListVaultMarketHoldingsItemDepositFromJSON(json['deposit']),
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'actions': ListVaultMarketHoldingsItemActionsFromJSON(json['actions']),
	};
}
export function ListVaultMarketHoldingsItemToJSON(value?: ListVaultMarketHoldingsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'situation': value.situation,
		'past': value.past,
		'source': value.source,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'variantLabel': value.variantLabel,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
		'bookKey': value.bookKey,
		'location': value.location,
		'valueCents': value.valueCents,
		'valueSource': value.valueSource,
		'markCents': value.markCents,
		'lastSaleCents': value.lastSaleCents,
		'declaredValueCents': value.declaredValueCents,
		'insuredValueCents': value.insuredValueCents,
		'storageAccruedCents': value.storageAccruedCents,
		'askPriceCents': value.askPriceCents,
		'earlyWithdrawFeeCents': value.earlyWithdrawFeeCents,
		'withdrawSpeed': value.withdrawSpeed,
		'withdrawTracking': value.withdrawTracking,
		'receivedAt': value.receivedAt,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'deposit': ListVaultMarketHoldingsItemDepositToJSON(value.deposit),
		'inventoryItemId': value.inventoryItemId,
		'actions': ListVaultMarketHoldingsItemActionsToJSON(value.actions),
	};
}
