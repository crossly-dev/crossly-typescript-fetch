import { CreateMarketingSegmentPreviewResponseDataSample, CreateMarketingSegmentPreviewResponseDataSampleFromJSON, CreateMarketingSegmentPreviewResponseDataSampleToJSON } from './CreateMarketingSegmentPreviewResponseDataSample.ts';
export interface CreateMarketingSegmentPreviewResponseData {
	count: number;
	/** Members with an address on the list that is still subscribed: who a campaign could email. */
	subscribedCount: number;
	sample: Array<CreateMarketingSegmentPreviewResponseDataSample>;
	/** The audience was larger than the evaluator reads (MAX_SEGMENT_AUDIENCE): the count is a floor. */
	truncated: boolean;
}
export function CreateMarketingSegmentPreviewResponseDataFromJSON(json: any): CreateMarketingSegmentPreviewResponseData {
	return CreateMarketingSegmentPreviewResponseDataFromJSONTyped(json, false);
}
export function CreateMarketingSegmentPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingSegmentPreviewResponseData {
	if (json == null) return json;
	return {
		'count': json['count'],
		'subscribedCount': json['subscribedCount'],
		'sample': ((json['sample'] as Array<any>).map(CreateMarketingSegmentPreviewResponseDataSampleFromJSON)),
		'truncated': json['truncated'],
	};
}
export function CreateMarketingSegmentPreviewResponseDataToJSON(value?: CreateMarketingSegmentPreviewResponseData | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'subscribedCount': value.subscribedCount,
		'sample': ((value.sample as Array<any>).map(CreateMarketingSegmentPreviewResponseDataSampleToJSON)),
		'truncated': value.truncated,
	};
}
