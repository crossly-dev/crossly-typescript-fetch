export interface CreateBuyerWholesaleQuoteAcceptResponseData {
	quote: { [key: string]: any; };
	lines: number;
}
export function CreateBuyerWholesaleQuoteAcceptResponseDataFromJSON(json: any): CreateBuyerWholesaleQuoteAcceptResponseData {
	return CreateBuyerWholesaleQuoteAcceptResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerWholesaleQuoteAcceptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleQuoteAcceptResponseData {
	if (json == null) return json;
	return {
		'quote': json['quote'],
		'lines': json['lines'],
	};
}
export function CreateBuyerWholesaleQuoteAcceptResponseDataToJSON(value?: CreateBuyerWholesaleQuoteAcceptResponseData | null): any {
	if (value == null) return value;
	return {
		'quote': value.quote,
		'lines': value.lines,
	};
}
