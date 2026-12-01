import { CreateMarketingSegmentPreviewResponseData, CreateMarketingSegmentPreviewResponseDataFromJSON, CreateMarketingSegmentPreviewResponseDataToJSON } from './CreateMarketingSegmentPreviewResponseData.ts';
export interface CreateMarketingSegmentPreviewResponse {
	data: CreateMarketingSegmentPreviewResponseData;
}
export function CreateMarketingSegmentPreviewResponseFromJSON(json: any): CreateMarketingSegmentPreviewResponse {
	return CreateMarketingSegmentPreviewResponseFromJSONTyped(json, false);
}
export function CreateMarketingSegmentPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingSegmentPreviewResponse {
	if (json == null) return json;
	return {
		'data': CreateMarketingSegmentPreviewResponseDataFromJSON(json['data']),
	};
}
export function CreateMarketingSegmentPreviewResponseToJSON(value?: CreateMarketingSegmentPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateMarketingSegmentPreviewResponseDataToJSON(value.data),
	};
}
