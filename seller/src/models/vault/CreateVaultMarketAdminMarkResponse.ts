export interface CreateVaultMarketAdminMarkResponse {
	uploaded: number;
}
export function CreateVaultMarketAdminMarkResponseFromJSON(json: any): CreateVaultMarketAdminMarkResponse {
	return CreateVaultMarketAdminMarkResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketAdminMarkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAdminMarkResponse {
	if (json == null) return json;
	return {
		'uploaded': json['uploaded'],
	};
}
export function CreateVaultMarketAdminMarkResponseToJSON(value?: CreateVaultMarketAdminMarkResponse | null): any {
	if (value == null) return value;
	return {
		'uploaded': value.uploaded,
	};
}
