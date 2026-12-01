export interface CreateVaultMarketShareSeryRequest {
	vaultItemId: string;
	retainedShares?: number | null;
	minRaiseShares?: number | null;
	days?: number | null;
	reserveCents?: number | null;
	requestId?: any | null;
}
export function CreateVaultMarketShareSeryRequestFromJSON(json: any): CreateVaultMarketShareSeryRequest {
	return CreateVaultMarketShareSeryRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketShareSeryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryRequest {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'retainedShares': json['retainedShares'] ?? undefined,
		'minRaiseShares': json['minRaiseShares'] ?? undefined,
		'days': json['days'] ?? undefined,
		'reserveCents': json['reserveCents'] ?? undefined,
		'requestId': json['requestId'] ?? undefined,
	};
}
export function CreateVaultMarketShareSeryRequestToJSON(value?: CreateVaultMarketShareSeryRequest | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'retainedShares': value.retainedShares,
		'minRaiseShares': value.minRaiseShares,
		'days': value.days,
		'reserveCents': value.reserveCents,
		'requestId': value.requestId,
	};
}
