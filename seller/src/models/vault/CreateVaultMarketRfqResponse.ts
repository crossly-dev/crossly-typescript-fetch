export interface CreateVaultMarketRfqResponse {
	id: string;
	expiresAt: string;
	invited: number;
}
export function CreateVaultMarketRfqResponseFromJSON(json: any): CreateVaultMarketRfqResponse {
	return CreateVaultMarketRfqResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketRfqResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketRfqResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'expiresAt': json['expiresAt'],
		'invited': json['invited'],
	};
}
export function CreateVaultMarketRfqResponseToJSON(value?: CreateVaultMarketRfqResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'expiresAt': value.expiresAt,
		'invited': value.invited,
	};
}
