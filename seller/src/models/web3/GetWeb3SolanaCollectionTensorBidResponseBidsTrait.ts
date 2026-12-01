export interface GetWeb3SolanaCollectionTensorBidResponseBidsTrait {
	type: string;
	value: string;
}
export function GetWeb3SolanaCollectionTensorBidResponseBidsTraitFromJSON(json: any): GetWeb3SolanaCollectionTensorBidResponseBidsTrait {
	return GetWeb3SolanaCollectionTensorBidResponseBidsTraitFromJSONTyped(json, false);
}
export function GetWeb3SolanaCollectionTensorBidResponseBidsTraitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3SolanaCollectionTensorBidResponseBidsTrait {
	if (json == null) return json;
	return {
		'type': json['type'],
		'value': json['value'],
	};
}
export function GetWeb3SolanaCollectionTensorBidResponseBidsTraitToJSON(value?: GetWeb3SolanaCollectionTensorBidResponseBidsTrait | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'value': value.value,
	};
}
