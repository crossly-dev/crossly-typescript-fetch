export interface CreateOrderRateResponse {
	rates: Array<any>;
}
export function CreateOrderRateResponseFromJSON(json: any): CreateOrderRateResponse {
	return CreateOrderRateResponseFromJSONTyped(json, false);
}
export function CreateOrderRateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRateResponse {
	if (json == null) return json;
	return {
		'rates': json['rates'],
	};
}
export function CreateOrderRateResponseToJSON(value?: CreateOrderRateResponse | null): any {
	if (value == null) return value;
	return {
		'rates': value.rates,
	};
}
