export interface BuyerWholesaleOrderSheetResponseDataLinesTerms {
	moq: number;
	casePack: number;
	maxPerOrder?: number | null;
	leadTimeDays?: number | null;
	backorder: string;
	restockEta?: string | null;
}
export function BuyerWholesaleOrderSheetResponseDataLinesTermsFromJSON(json: any): BuyerWholesaleOrderSheetResponseDataLinesTerms {
	return BuyerWholesaleOrderSheetResponseDataLinesTermsFromJSONTyped(json, false);
}
export function BuyerWholesaleOrderSheetResponseDataLinesTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerWholesaleOrderSheetResponseDataLinesTerms {
	if (json == null) return json;
	return {
		'moq': json['moq'],
		'casePack': json['casePack'],
		'maxPerOrder': json['maxPerOrder'] ?? undefined,
		'leadTimeDays': json['leadTimeDays'] ?? undefined,
		'backorder': json['backorder'],
		'restockEta': json['restockEta'] ?? undefined,
	};
}
export function BuyerWholesaleOrderSheetResponseDataLinesTermsToJSON(value?: BuyerWholesaleOrderSheetResponseDataLinesTerms | null): any {
	if (value == null) return value;
	return {
		'moq': value.moq,
		'casePack': value.casePack,
		'maxPerOrder': value.maxPerOrder,
		'leadTimeDays': value.leadTimeDays,
		'backorder': value.backorder,
		'restockEta': value.restockEta,
	};
}
