export interface CreateProductionRunPurchaseRequest {
	paymentRef?: string | null;
}
export function CreateProductionRunPurchaseRequestFromJSON(json: any): CreateProductionRunPurchaseRequest {
	return CreateProductionRunPurchaseRequestFromJSONTyped(json, false);
}
export function CreateProductionRunPurchaseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionRunPurchaseRequest {
	if (json == null) return json;
	return {
		'paymentRef': json['paymentRef'] ?? undefined,
	};
}
export function CreateProductionRunPurchaseRequestToJSON(value?: CreateProductionRunPurchaseRequest | null): any {
	if (value == null) return value;
	return {
		'paymentRef': value.paymentRef,
	};
}
