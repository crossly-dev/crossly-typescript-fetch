export interface CreateVaultMarketGiftResponse {
	id: string;
	expiresAt: string;
}
export function CreateVaultMarketGiftResponseFromJSON(json: any): CreateVaultMarketGiftResponse {
	return CreateVaultMarketGiftResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketGiftResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGiftResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'expiresAt': json['expiresAt'],
	};
}
export function CreateVaultMarketGiftResponseToJSON(value?: CreateVaultMarketGiftResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'expiresAt': value.expiresAt,
	};
}
