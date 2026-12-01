import { ListVaultMarketLocateMineItemCollateral, ListVaultMarketLocateMineItemCollateralFromJSON, ListVaultMarketLocateMineItemCollateralToJSON } from './ListVaultMarketLocateMineItemCollateral.ts';
export interface ListVaultMarketLocateMineItem {
	id: string;
	bookKey: string;
	requested: number;
	held: number;
	termDays?: number | null;
	aprBps: number;
	status: string;
	heldUntil: string;
	collateral: ListVaultMarketLocateMineItemCollateral;
	createdAt: string;
}
export function ListVaultMarketLocateMineItemFromJSON(json: any): ListVaultMarketLocateMineItem {
	return ListVaultMarketLocateMineItemFromJSONTyped(json, false);
}
export function ListVaultMarketLocateMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketLocateMineItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'bookKey': json['bookKey'],
		'requested': json['requested'],
		'held': json['held'],
		'termDays': json['termDays'] ?? undefined,
		'aprBps': json['aprBps'],
		'status': json['status'],
		'heldUntil': json['heldUntil'],
		'collateral': ListVaultMarketLocateMineItemCollateralFromJSON(json['collateral']),
		'createdAt': json['createdAt'],
	};
}
export function ListVaultMarketLocateMineItemToJSON(value?: ListVaultMarketLocateMineItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'bookKey': value.bookKey,
		'requested': value.requested,
		'held': value.held,
		'termDays': value.termDays,
		'aprBps': value.aprBps,
		'status': value.status,
		'heldUntil': value.heldUntil,
		'collateral': ListVaultMarketLocateMineItemCollateralToJSON(value.collateral),
		'createdAt': value.createdAt,
	};
}
