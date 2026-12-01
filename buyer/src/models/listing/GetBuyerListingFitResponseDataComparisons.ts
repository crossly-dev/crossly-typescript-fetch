import { GetBuyerListingFitResponseDataComparisonsResult, GetBuyerListingFitResponseDataComparisonsResultFromJSON, GetBuyerListingFitResponseDataComparisonsResultToJSON } from './GetBuyerListingFitResponseDataComparisonsResult.ts';
export interface GetBuyerListingFitResponseDataComparisons {
	refId: string;
	label: string;
	result: GetBuyerListingFitResponseDataComparisonsResult;
}
export function GetBuyerListingFitResponseDataComparisonsFromJSON(json: any): GetBuyerListingFitResponseDataComparisons {
	return GetBuyerListingFitResponseDataComparisonsFromJSONTyped(json, false);
}
export function GetBuyerListingFitResponseDataComparisonsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingFitResponseDataComparisons {
	if (json == null) return json;
	return {
		'refId': json['refId'],
		'label': json['label'],
		'result': GetBuyerListingFitResponseDataComparisonsResultFromJSON(json['result']),
	};
}
export function GetBuyerListingFitResponseDataComparisonsToJSON(value?: GetBuyerListingFitResponseDataComparisons | null): any {
	if (value == null) return value;
	return {
		'refId': value.refId,
		'label': value.label,
		'result': GetBuyerListingFitResponseDataComparisonsResultToJSON(value.result),
	};
}
