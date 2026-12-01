import { ListMarketingSegmentsItem, ListMarketingSegmentsItemFromJSON, ListMarketingSegmentsItemToJSON } from '../marketing/ListMarketingSegmentsItem.ts';
export interface MarketingSegmentResponse {
	data: ListMarketingSegmentsItem;
}
export function MarketingSegmentResponseFromJSON(json: any): MarketingSegmentResponse {
	return MarketingSegmentResponseFromJSONTyped(json, false);
}
export function MarketingSegmentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): MarketingSegmentResponse {
	if (json == null) return json;
	return {
		'data': ListMarketingSegmentsItemFromJSON(json['data']),
	};
}
export function MarketingSegmentResponseToJSON(value?: MarketingSegmentResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListMarketingSegmentsItemToJSON(value.data),
	};
}
