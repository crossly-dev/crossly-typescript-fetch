export interface CreateBuyerCartOptimizerResponseDataLinesLine {
	query: string;
	quantity: number;
}
export function CreateBuyerCartOptimizerResponseDataLinesLineFromJSON(json: any): CreateBuyerCartOptimizerResponseDataLinesLine {
	return CreateBuyerCartOptimizerResponseDataLinesLineFromJSONTyped(json, false);
}
export function CreateBuyerCartOptimizerResponseDataLinesLineFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartOptimizerResponseDataLinesLine {
	if (json == null) return json;
	return {
		'query': json['query'],
		'quantity': json['quantity'],
	};
}
export function CreateBuyerCartOptimizerResponseDataLinesLineToJSON(value?: CreateBuyerCartOptimizerResponseDataLinesLine | null): any {
	if (value == null) return value;
	return {
		'query': value.query,
		'quantity': value.quantity,
	};
}
