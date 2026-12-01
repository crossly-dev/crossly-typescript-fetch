export interface CreateWeb3SolanaOfferConfirmResponse {
	status: CreateWeb3SolanaOfferConfirmResponseStatusEnum;
}
export enum CreateWeb3SolanaOfferConfirmResponseStatusEnum {
	Cancelled = 'cancelled',
	Filled = 'filled'
}
export function CreateWeb3SolanaOfferConfirmResponseFromJSON(json: any): CreateWeb3SolanaOfferConfirmResponse {
	return CreateWeb3SolanaOfferConfirmResponseFromJSONTyped(json, false);
}
export function CreateWeb3SolanaOfferConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaOfferConfirmResponse {
	if (json == null) return json;
	return {
		'status': json['status'],
	};
}
export function CreateWeb3SolanaOfferConfirmResponseToJSON(value?: CreateWeb3SolanaOfferConfirmResponse | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
	};
}
