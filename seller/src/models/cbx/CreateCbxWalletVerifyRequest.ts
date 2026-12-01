export interface CreateCbxWalletVerifyRequest {
	subjectId: string;
	walletId: string;
	signature: string;
}
export function CreateCbxWalletVerifyRequestFromJSON(json: any): CreateCbxWalletVerifyRequest {
	return CreateCbxWalletVerifyRequestFromJSONTyped(json, false);
}
export function CreateCbxWalletVerifyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletVerifyRequest {
	if (json == null) return json;
	return {
		'subjectId': json['subjectId'],
		'walletId': json['walletId'],
		'signature': json['signature'],
	};
}
export function CreateCbxWalletVerifyRequestToJSON(value?: CreateCbxWalletVerifyRequest | null): any {
	if (value == null) return value;
	return {
		'subjectId': value.subjectId,
		'walletId': value.walletId,
		'signature': value.signature,
	};
}
