export interface ListVaultMarketHoldingsItemDeposit {
	id: string;
	status: string;
	autoListBps?: number | null;
	lendWhenIdle: boolean;
	batchId?: string | null;
	setupNote?: string | null;
	inventoryItemId?: string | null;
}
export function ListVaultMarketHoldingsItemDepositFromJSON(json: any): ListVaultMarketHoldingsItemDeposit {
	return ListVaultMarketHoldingsItemDepositFromJSONTyped(json, false);
}
export function ListVaultMarketHoldingsItemDepositFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketHoldingsItemDeposit {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'autoListBps': json['autoListBps'] ?? undefined,
		'lendWhenIdle': json['lendWhenIdle'],
		'batchId': json['batchId'] ?? undefined,
		'setupNote': json['setupNote'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
	};
}
export function ListVaultMarketHoldingsItemDepositToJSON(value?: ListVaultMarketHoldingsItemDeposit | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'autoListBps': value.autoListBps,
		'lendWhenIdle': value.lendWhenIdle,
		'batchId': value.batchId,
		'setupNote': value.setupNote,
		'inventoryItemId': value.inventoryItemId,
	};
}
