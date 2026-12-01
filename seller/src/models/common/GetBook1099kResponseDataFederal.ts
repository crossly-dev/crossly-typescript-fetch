export interface GetBook1099kResponseDataFederal {
	grossCents: number;
	transactions: number;
}
export function GetBook1099kResponseDataFederalFromJSON(json: any): GetBook1099kResponseDataFederal {
	return GetBook1099kResponseDataFederalFromJSONTyped(json, false);
}
export function GetBook1099kResponseDataFederalFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBook1099kResponseDataFederal {
	if (json == null) return json;
	return {
		'grossCents': json['grossCents'],
		'transactions': json['transactions'],
	};
}
export function GetBook1099kResponseDataFederalToJSON(value?: GetBook1099kResponseDataFederal | null): any {
	if (value == null) return value;
	return {
		'grossCents': value.grossCents,
		'transactions': value.transactions,
	};
}
