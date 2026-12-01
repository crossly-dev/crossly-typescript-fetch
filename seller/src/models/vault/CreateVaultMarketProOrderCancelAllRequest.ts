export interface CreateVaultMarketProOrderCancelAllRequest {
	bookKey?: string;
}
export function CreateVaultMarketProOrderCancelAllRequestFromJSON(json: any): CreateVaultMarketProOrderCancelAllRequest {
	return CreateVaultMarketProOrderCancelAllRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketProOrderCancelAllRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProOrderCancelAllRequest {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'] ?? undefined,
	};
}
export function CreateVaultMarketProOrderCancelAllRequestToJSON(value?: CreateVaultMarketProOrderCancelAllRequest | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
	};
}
