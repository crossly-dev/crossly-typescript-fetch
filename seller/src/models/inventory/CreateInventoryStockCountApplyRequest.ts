export interface CreateInventoryStockCountApplyRequest {
	/** Mark identified units expected in the scope and never scanned as lost. Default false. */
	markMissingLost?: boolean;
	/** Leave items nobody counted alone (a partial count). Default false: an uncounted item counts as 0. */
	onlyCounted?: boolean;
	/** Push the new quantities to the marketplaces. Default true. */
	syncMarketplaces?: boolean;
}
export function CreateInventoryStockCountApplyRequestFromJSON(json: any): CreateInventoryStockCountApplyRequest {
	return CreateInventoryStockCountApplyRequestFromJSONTyped(json, false);
}
export function CreateInventoryStockCountApplyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryStockCountApplyRequest {
	if (json == null) return json;
	return {
		'markMissingLost': json['markMissingLost'] ?? undefined,
		'onlyCounted': json['onlyCounted'] ?? undefined,
		'syncMarketplaces': json['syncMarketplaces'] ?? undefined,
	};
}
export function CreateInventoryStockCountApplyRequestToJSON(value?: CreateInventoryStockCountApplyRequest | null): any {
	if (value == null) return value;
	return {
		'markMissingLost': value.markMissingLost,
		'onlyCounted': value.onlyCounted,
		'syncMarketplaces': value.syncMarketplaces,
	};
}
