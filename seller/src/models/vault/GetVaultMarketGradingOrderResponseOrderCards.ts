export interface GetVaultMarketGradingOrderResponseOrderCards {
	id: string;
	source: GetVaultMarketGradingOrderResponseOrderCardsSourceEnum;
	title: string;
	imageUrl?: string | null;
	inventoryItemId?: string | null;
	declaredValueCents: number;
	notes?: string | null;
	addOns: Array<string>;
	status: GetVaultMarketGradingOrderResponseOrderCardsStatusEnum;
	statusLabel: string;
	grade?: { [key: string]: any; } | null;
	/** The slab once back (front, back), then the intake photos taken at the vault. */
	images: Array<string>;
	reviewNote?: string | null;
	costs: { [key: string]: any; };
}
export enum GetVaultMarketGradingOrderResponseOrderCardsSourceEnum {
	Vault = 'vault',
	Inventory = 'inventory'
}/**
*/
export enum GetVaultMarketGradingOrderResponseOrderCardsStatusEnum {
	Refunded = 'refunded',
	Received = 'received',
	Released = 'released',
	Reserved = 'reserved',
	Charged = 'charged',
	ShippedToHub = 'shipped_to_hub',
	PrescreenFailed = 'prescreen_failed',
	AtGrader = 'at_grader',
	Graded = 'graded',
	Returning = 'returning',
	Returned = 'returned',
	Vaulted = 'vaulted'
}
export function GetVaultMarketGradingOrderResponseOrderCardsFromJSON(json: any): GetVaultMarketGradingOrderResponseOrderCards {
	return GetVaultMarketGradingOrderResponseOrderCardsFromJSONTyped(json, false);
}
export function GetVaultMarketGradingOrderResponseOrderCardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingOrderResponseOrderCards {
	if (json == null) return json;
	return {
		'id': json['id'],
		'source': json['source'],
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'declaredValueCents': json['declaredValueCents'],
		'notes': json['notes'] ?? undefined,
		'addOns': json['addOns'],
		'status': json['status'],
		'statusLabel': json['statusLabel'],
		'grade': json['grade'] ?? undefined,
		'images': json['images'],
		'reviewNote': json['reviewNote'] ?? undefined,
		'costs': json['costs'],
	};
}
export function GetVaultMarketGradingOrderResponseOrderCardsToJSON(value?: GetVaultMarketGradingOrderResponseOrderCards | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'source': value.source,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'inventoryItemId': value.inventoryItemId,
		'declaredValueCents': value.declaredValueCents,
		'notes': value.notes,
		'addOns': value.addOns,
		'status': value.status,
		'statusLabel': value.statusLabel,
		'grade': value.grade,
		'images': value.images,
		'reviewNote': value.reviewNote,
		'costs': value.costs,
	};
}
