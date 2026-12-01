export interface CreateWeb3WalletChallengeResponse {
	walletId: string;
	message: string;
}
export function CreateWeb3WalletChallengeResponseFromJSON(json: any): CreateWeb3WalletChallengeResponse {
	return CreateWeb3WalletChallengeResponseFromJSONTyped(json, false);
}
export function CreateWeb3WalletChallengeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3WalletChallengeResponse {
	if (json == null) return json;
	return {
		'walletId': json['walletId'],
		'message': json['message'],
	};
}
export function CreateWeb3WalletChallengeResponseToJSON(value?: CreateWeb3WalletChallengeResponse | null): any {
	if (value == null) return value;
	return {
		'walletId': value.walletId,
		'message': value.message,
	};
}
