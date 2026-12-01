export interface CreateVaultMarketShareViewingBookRequest {
	guests?: number | null;
}
export function CreateVaultMarketShareViewingBookRequestFromJSON(json: any): CreateVaultMarketShareViewingBookRequest {
	return CreateVaultMarketShareViewingBookRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketShareViewingBookRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareViewingBookRequest {
	if (json == null) return json;
	return {
		'guests': json['guests'] ?? undefined,
	};
}
export function CreateVaultMarketShareViewingBookRequestToJSON(value?: CreateVaultMarketShareViewingBookRequest | null): any {
	if (value == null) return value;
	return {
		'guests': value.guests,
	};
}
