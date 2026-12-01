export interface CreateBuyerPackOpenRequest {
	confirmAdult: boolean;
	paymentMethodId?: string;
}
export function CreateBuyerPackOpenRequestFromJSON(json: any): CreateBuyerPackOpenRequest {
	return CreateBuyerPackOpenRequestFromJSONTyped(json, false);
}
export function CreateBuyerPackOpenRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPackOpenRequest {
	if (json == null) return json;
	return {
		'confirmAdult': json['confirmAdult'],
		'paymentMethodId': json['paymentMethodId'] ?? undefined,
	};
}
export function CreateBuyerPackOpenRequestToJSON(value?: CreateBuyerPackOpenRequest | null): any {
	if (value == null) return value;
	return {
		'confirmAdult': value.confirmAdult,
		'paymentMethodId': value.paymentMethodId,
	};
}
