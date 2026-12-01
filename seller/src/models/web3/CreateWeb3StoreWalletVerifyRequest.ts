export interface CreateWeb3StoreWalletVerifyRequest {
	walletId: string;
	signature?: string;
}
export function CreateWeb3StoreWalletVerifyRequestFromJSON(json: any): CreateWeb3StoreWalletVerifyRequest {
	return CreateWeb3StoreWalletVerifyRequestFromJSONTyped(json, false);
}
export function CreateWeb3StoreWalletVerifyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3StoreWalletVerifyRequest {
	if (json == null) return json;
	return {
		'walletId': json['walletId'],
		'signature': json['signature'] ?? undefined,
	};
}
export function CreateWeb3StoreWalletVerifyRequestToJSON(value?: CreateWeb3StoreWalletVerifyRequest | null): any {
	if (value == null) return value;
	return {
		'walletId': value.walletId,
		'signature': value.signature,
	};
}
