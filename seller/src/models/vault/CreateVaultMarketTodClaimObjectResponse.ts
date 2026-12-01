export interface CreateVaultMarketTodClaimObjectResponse {
	id: string;
	status: string;
	estateUnlocked: boolean;
}
export function CreateVaultMarketTodClaimObjectResponseFromJSON(json: any): CreateVaultMarketTodClaimObjectResponse {
	return CreateVaultMarketTodClaimObjectResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketTodClaimObjectResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketTodClaimObjectResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'estateUnlocked': json['estateUnlocked'],
	};
}
export function CreateVaultMarketTodClaimObjectResponseToJSON(value?: CreateVaultMarketTodClaimObjectResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'estateUnlocked': value.estateUnlocked,
	};
}
