export interface CreateVaultMarketDcmLinkRequest {
	accountRef: string;
	code: string;
	subaccountId?: string;
}
export function CreateVaultMarketDcmLinkRequestFromJSON(json: any): CreateVaultMarketDcmLinkRequest {
	return CreateVaultMarketDcmLinkRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketDcmLinkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDcmLinkRequest {
	if (json == null) return json;
	return {
		'accountRef': json['accountRef'],
		'code': json['code'],
		'subaccountId': json['subaccountId'] ?? undefined,
	};
}
export function CreateVaultMarketDcmLinkRequestToJSON(value?: CreateVaultMarketDcmLinkRequest | null): any {
	if (value == null) return value;
	return {
		'accountRef': value.accountRef,
		'code': value.code,
		'subaccountId': value.subaccountId,
	};
}
