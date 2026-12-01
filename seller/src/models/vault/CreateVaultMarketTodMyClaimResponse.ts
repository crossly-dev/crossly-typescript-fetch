export interface CreateVaultMarketTodMyClaimResponse {
	id: string;
	status: string;
	existing: boolean;
}
export function CreateVaultMarketTodMyClaimResponseFromJSON(json: any): CreateVaultMarketTodMyClaimResponse {
	return CreateVaultMarketTodMyClaimResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketTodMyClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketTodMyClaimResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'existing': json['existing'],
	};
}
export function CreateVaultMarketTodMyClaimResponseToJSON(value?: CreateVaultMarketTodMyClaimResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'existing': value.existing,
	};
}
