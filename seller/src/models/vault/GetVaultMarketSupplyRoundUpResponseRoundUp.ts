import { exists } from '../../runtime.ts';
import { CreateVaultMarketMmLpResponseKey, CreateVaultMarketMmLpResponseKeyFromJSON, CreateVaultMarketMmLpResponseKeyToJSON } from './CreateVaultMarketMmLpResponseKey.ts';
import { GetVaultMarketSupplyRoundUpResponseRoundUpEntries, GetVaultMarketSupplyRoundUpResponseRoundUpEntriesFromJSON, GetVaultMarketSupplyRoundUpResponseRoundUpEntriesToJSON } from './GetVaultMarketSupplyRoundUpResponseRoundUpEntries.ts';
export interface GetVaultMarketSupplyRoundUpResponseRoundUp {
	shareBps: number;
	bookKey: string;
	key?: CreateVaultMarketMmLpResponseKey | null;
	active: boolean;
	name?: string | null;
	variantLabel?: string | null;
	imageUrl?: string | null;
	budgetCents: number;
	armedRecurringBuyId?: string | null;
	stateNote?: string | null;
	countingPayoutsFrom: string;
	entries: Array<GetVaultMarketSupplyRoundUpResponseRoundUpEntries>;
}
export function GetVaultMarketSupplyRoundUpResponseRoundUpFromJSON(json: any): GetVaultMarketSupplyRoundUpResponseRoundUp {
	return GetVaultMarketSupplyRoundUpResponseRoundUpFromJSONTyped(json, false);
}
export function GetVaultMarketSupplyRoundUpResponseRoundUpFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyRoundUpResponseRoundUp {
	if (json == null) return json;
	return {
		'shareBps': json['shareBps'],
		'bookKey': json['bookKey'],
		'key': !exists(json, 'key') ? undefined : CreateVaultMarketMmLpResponseKeyFromJSON(json['key']),
		'active': json['active'],
		'name': json['name'] ?? undefined,
		'variantLabel': json['variantLabel'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'budgetCents': json['budgetCents'],
		'armedRecurringBuyId': json['armedRecurringBuyId'] ?? undefined,
		'stateNote': json['stateNote'] ?? undefined,
		'countingPayoutsFrom': json['countingPayoutsFrom'],
		'entries': ((json['entries'] as Array<any>).map(GetVaultMarketSupplyRoundUpResponseRoundUpEntriesFromJSON)),
	};
}
export function GetVaultMarketSupplyRoundUpResponseRoundUpToJSON(value?: GetVaultMarketSupplyRoundUpResponseRoundUp | null): any {
	if (value == null) return value;
	return {
		'shareBps': value.shareBps,
		'bookKey': value.bookKey,
		'key': CreateVaultMarketMmLpResponseKeyToJSON(value.key),
		'active': value.active,
		'name': value.name,
		'variantLabel': value.variantLabel,
		'imageUrl': value.imageUrl,
		'budgetCents': value.budgetCents,
		'armedRecurringBuyId': value.armedRecurringBuyId,
		'stateNote': value.stateNote,
		'countingPayoutsFrom': value.countingPayoutsFrom,
		'entries': ((value.entries as Array<any>).map(GetVaultMarketSupplyRoundUpResponseRoundUpEntriesToJSON)),
	};
}
