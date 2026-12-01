export interface CreateVaultMarketEntityHaltRequest {
	reason: string;
	subaccountId?: string | null;
}
export function CreateVaultMarketEntityHaltRequestFromJSON(json: any): CreateVaultMarketEntityHaltRequest {
	return CreateVaultMarketEntityHaltRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketEntityHaltRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityHaltRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'],
		'subaccountId': json['subaccountId'] ?? undefined,
	};
}
export function CreateVaultMarketEntityHaltRequestToJSON(value?: CreateVaultMarketEntityHaltRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
		'subaccountId': value.subaccountId,
	};
}
