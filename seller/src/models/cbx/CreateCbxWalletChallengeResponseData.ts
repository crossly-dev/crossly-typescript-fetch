export interface CreateCbxWalletChallengeResponseData {
	walletId: string;
	/** The exact text to present for signing. */
	message: string;
	nonce: string;
	expiresInMs: number;
}
export function CreateCbxWalletChallengeResponseDataFromJSON(json: any): CreateCbxWalletChallengeResponseData {
	return CreateCbxWalletChallengeResponseDataFromJSONTyped(json, false);
}
export function CreateCbxWalletChallengeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletChallengeResponseData {
	if (json == null) return json;
	return {
		'walletId': json['walletId'],
		'message': json['message'],
		'nonce': json['nonce'],
		'expiresInMs': json['expiresInMs'],
	};
}
export function CreateCbxWalletChallengeResponseDataToJSON(value?: CreateCbxWalletChallengeResponseData | null): any {
	if (value == null) return value;
	return {
		'walletId': value.walletId,
		'message': value.message,
		'nonce': value.nonce,
		'expiresInMs': value.expiresInMs,
	};
}
