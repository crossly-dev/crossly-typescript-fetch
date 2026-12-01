import { exists } from '../../runtime.ts';
import { GetBuyerListingFitResponseDataChart, GetBuyerListingFitResponseDataChartFromJSON, GetBuyerListingFitResponseDataChartToJSON } from './GetBuyerListingFitResponseDataChart.ts';
import { GetBuyerListingFitResponseDataComparisons, GetBuyerListingFitResponseDataComparisonsFromJSON, GetBuyerListingFitResponseDataComparisonsToJSON } from './GetBuyerListingFitResponseDataComparisons.ts';
export interface GetBuyerListingFitResponseData {
	chart?: GetBuyerListingFitResponseDataChart | null;
	comparisons: Array<GetBuyerListingFitResponseDataComparisons>;
}
export function GetBuyerListingFitResponseDataFromJSON(json: any): GetBuyerListingFitResponseData {
	return GetBuyerListingFitResponseDataFromJSONTyped(json, false);
}
export function GetBuyerListingFitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingFitResponseData {
	if (json == null) return json;
	return {
		'chart': !exists(json, 'chart') ? undefined : GetBuyerListingFitResponseDataChartFromJSON(json['chart']),
		'comparisons': ((json['comparisons'] as Array<any>).map(GetBuyerListingFitResponseDataComparisonsFromJSON)),
	};
}
export function GetBuyerListingFitResponseDataToJSON(value?: GetBuyerListingFitResponseData | null): any {
	if (value == null) return value;
	return {
		'chart': GetBuyerListingFitResponseDataChartToJSON(value.chart),
		'comparisons': ((value.comparisons as Array<any>).map(GetBuyerListingFitResponseDataComparisonsToJSON)),
	};
}
