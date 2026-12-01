export interface CreateWeb3WalletVerifyRequest {
	walletId: string;
	signature: string;
}
export function CreateWeb3WalletVerifyRequestFromJSON(json: any): CreateWeb3WalletVerifyRequest {
	return CreateWeb3WalletVerifyRequestFromJSONTyped(json, false);
}
export function CreateWeb3WalletVerifyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3WalletVerifyRequest {
	if (json == null) return json;
	return {
		'walletId': json['walletId'],
		'signature': json['signature'],
	};
}
export function CreateWeb3WalletVerifyRequestToJSON(value?: CreateWeb3WalletVerifyRequest | null): any {
	if (value == null) return value;
	return {
		'walletId': value.walletId,
		'signature': value.signature,
	};
}
