export interface UpdateWorldMePrefRequest {
	shareWalletAddress: boolean;
}
export function UpdateWorldMePrefRequestFromJSON(json: any): UpdateWorldMePrefRequest {
	return UpdateWorldMePrefRequestFromJSONTyped(json, false);
}
export function UpdateWorldMePrefRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldMePrefRequest {
	if (json == null) return json;
	return {
		'shareWalletAddress': json['shareWalletAddress'],
	};
}
export function UpdateWorldMePrefRequestToJSON(value?: UpdateWorldMePrefRequest | null): any {
	if (value == null) return value;
	return {
		'shareWalletAddress': value.shareWalletAddress,
	};
}
