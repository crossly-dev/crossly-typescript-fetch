export interface GetSourcingReceiptResponse {
	log: Array<any>;
}
export function GetSourcingReceiptResponseFromJSON(json: any): GetSourcingReceiptResponse {
	return GetSourcingReceiptResponseFromJSONTyped(json, false);
}
export function GetSourcingReceiptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSourcingReceiptResponse {
	if (json == null) return json;
	return {
		'log': json['log'],
	};
}
export function GetSourcingReceiptResponseToJSON(value?: GetSourcingReceiptResponse | null): any {
	if (value == null) return value;
	return {
		'log': value.log,
	};
}
