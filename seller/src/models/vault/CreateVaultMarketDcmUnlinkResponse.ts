export interface CreateVaultMarketDcmUnlinkResponse {
	linked: boolean;
}
export function CreateVaultMarketDcmUnlinkResponseFromJSON(json: any): CreateVaultMarketDcmUnlinkResponse {
	return CreateVaultMarketDcmUnlinkResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketDcmUnlinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDcmUnlinkResponse {
	if (json == null) return json;
	return {
		'linked': json['linked'],
	};
}
export function CreateVaultMarketDcmUnlinkResponseToJSON(value?: CreateVaultMarketDcmUnlinkResponse | null): any {
	if (value == null) return value;
	return {
		'linked': value.linked,
	};
}
