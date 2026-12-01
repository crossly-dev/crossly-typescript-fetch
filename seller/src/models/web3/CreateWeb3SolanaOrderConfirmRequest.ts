export interface CreateWeb3SolanaOrderConfirmRequest {
	signature: string;
	action: CreateWeb3SolanaOrderConfirmRequestActionEnum;
	buyer?: string;
}
export enum CreateWeb3SolanaOrderConfirmRequestActionEnum {
	Delist = 'delist',
	Buy = 'buy'
}
export function CreateWeb3SolanaOrderConfirmRequestFromJSON(json: any): CreateWeb3SolanaOrderConfirmRequest {
	return CreateWeb3SolanaOrderConfirmRequestFromJSONTyped(json, false);
}
export function CreateWeb3SolanaOrderConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaOrderConfirmRequest {
	if (json == null) return json;
	return {
		'signature': json['signature'],
		'action': json['action'],
		'buyer': json['buyer'] ?? undefined,
	};
}
export function CreateWeb3SolanaOrderConfirmRequestToJSON(value?: CreateWeb3SolanaOrderConfirmRequest | null): any {
	if (value == null) return value;
	return {
		'signature': value.signature,
		'action': value.action,
		'buyer': value.buyer,
	};
}
