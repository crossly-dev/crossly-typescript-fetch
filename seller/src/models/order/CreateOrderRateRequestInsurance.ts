export interface CreateOrderRateRequestInsurance {
	amountCents: number;
}
export function CreateOrderRateRequestInsuranceFromJSON(json: any): CreateOrderRateRequestInsurance {
	return CreateOrderRateRequestInsuranceFromJSONTyped(json, false);
}
export function CreateOrderRateRequestInsuranceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRateRequestInsurance {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'],
	};
}
export function CreateOrderRateRequestInsuranceToJSON(value?: CreateOrderRateRequestInsurance | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
	};
}
