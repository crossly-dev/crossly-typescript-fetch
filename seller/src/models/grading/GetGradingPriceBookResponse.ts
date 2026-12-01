import { GetGradingPriceBookResponseGraders, GetGradingPriceBookResponseGradersFromJSON, GetGradingPriceBookResponseGradersToJSON } from './GetGradingPriceBookResponseGraders.ts';
export interface GetGradingPriceBookResponse {
	graders: Array<GetGradingPriceBookResponseGraders>;
	/** Always 0: Crossly adds nothing to the grader's price. Kept so older apps and SDKs that read it still work. */
	handlingCents: number;
	currency: string;
}
export function GetGradingPriceBookResponseFromJSON(json: any): GetGradingPriceBookResponse {
	return GetGradingPriceBookResponseFromJSONTyped(json, false);
}
export function GetGradingPriceBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGradingPriceBookResponse {
	if (json == null) return json;
	return {
		'graders': ((json['graders'] as Array<any>).map(GetGradingPriceBookResponseGradersFromJSON)),
		'handlingCents': json['handlingCents'],
		'currency': json['currency'],
	};
}
export function GetGradingPriceBookResponseToJSON(value?: GetGradingPriceBookResponse | null): any {
	if (value == null) return value;
	return {
		'graders': ((value.graders as Array<any>).map(GetGradingPriceBookResponseGradersToJSON)),
		'handlingCents': value.handlingCents,
		'currency': value.currency,
	};
}
