export interface ListVaultMarketBlocksItemLines {
	subaccountId: string;
	accountId: string;
	lead: boolean;
	plannedQuantity: number;
	allocatedQuantity?: number | null;
	avgPriceCents?: number | null;
	cashCents?: number | null;
	status: string;
	error?: string | null;
	allocatedAt?: string | null;
}
export function ListVaultMarketBlocksItemLinesFromJSON(json: any): ListVaultMarketBlocksItemLines {
	return ListVaultMarketBlocksItemLinesFromJSONTyped(json, false);
}
export function ListVaultMarketBlocksItemLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketBlocksItemLines {
	if (json == null) return json;
	return {
		'subaccountId': json['subaccountId'],
		'accountId': json['accountId'],
		'lead': json['lead'],
		'plannedQuantity': json['plannedQuantity'],
		'allocatedQuantity': json['allocatedQuantity'] ?? undefined,
		'avgPriceCents': json['avgPriceCents'] ?? undefined,
		'cashCents': json['cashCents'] ?? undefined,
		'status': json['status'],
		'error': json['error'] ?? undefined,
		'allocatedAt': json['allocatedAt'] ?? undefined,
	};
}
export function ListVaultMarketBlocksItemLinesToJSON(value?: ListVaultMarketBlocksItemLines | null): any {
	if (value == null) return value;
	return {
		'subaccountId': value.subaccountId,
		'accountId': value.accountId,
		'lead': value.lead,
		'plannedQuantity': value.plannedQuantity,
		'allocatedQuantity': value.allocatedQuantity,
		'avgPriceCents': value.avgPriceCents,
		'cashCents': value.cashCents,
		'status': value.status,
		'error': value.error,
		'allocatedAt': value.allocatedAt,
	};
}
