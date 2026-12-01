export interface CreateWeb3SolanaOfferConfirmRequest {
	signature: string;
	action: CreateWeb3SolanaOfferConfirmRequestActionEnum;
	seller?: string;
}
export enum CreateWeb3SolanaOfferConfirmRequestActionEnum {
	Accept = 'accept',
	Cancel = 'cancel'
}
export function CreateWeb3SolanaOfferConfirmRequestFromJSON(json: any): CreateWeb3SolanaOfferConfirmRequest {
	return CreateWeb3SolanaOfferConfirmRequestFromJSONTyped(json, false);
}
export function CreateWeb3SolanaOfferConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaOfferConfirmRequest {
	if (json == null) return json;
	return {
		'signature': json['signature'],
		'action': json['action'],
		'seller': json['seller'] ?? undefined,
	};
}
export function CreateWeb3SolanaOfferConfirmRequestToJSON(value?: CreateWeb3SolanaOfferConfirmRequest | null): any {
	if (value == null) return value;
	return {
		'signature': value.signature,
		'action': value.action,
		'seller': value.seller,
	};
}
