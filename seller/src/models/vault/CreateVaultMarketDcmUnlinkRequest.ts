export interface CreateVaultMarketDcmUnlinkRequest {
	subaccountId?: string;
}
export function CreateVaultMarketDcmUnlinkRequestFromJSON(json: any): CreateVaultMarketDcmUnlinkRequest {
	return CreateVaultMarketDcmUnlinkRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketDcmUnlinkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDcmUnlinkRequest {
	if (json == null) return json;
	return {
		'subaccountId': json['subaccountId'] ?? undefined,
	};
}
export function CreateVaultMarketDcmUnlinkRequestToJSON(value?: CreateVaultMarketDcmUnlinkRequest | null): any {
	if (value == null) return value;
	return {
		'subaccountId': value.subaccountId,
	};
}
