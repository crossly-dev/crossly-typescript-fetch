export interface CreateMarketingSegmentPreviewResponseDataSample {
	handle?: string | null;
	email?: string | null;
	name?: string | null;
	subscribed: boolean;
}
export function CreateMarketingSegmentPreviewResponseDataSampleFromJSON(json: any): CreateMarketingSegmentPreviewResponseDataSample {
	return CreateMarketingSegmentPreviewResponseDataSampleFromJSONTyped(json, false);
}
export function CreateMarketingSegmentPreviewResponseDataSampleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingSegmentPreviewResponseDataSample {
	if (json == null) return json;
	return {
		'handle': json['handle'] ?? undefined,
		'email': json['email'] ?? undefined,
		'name': json['name'] ?? undefined,
		'subscribed': json['subscribed'],
	};
}
export function CreateMarketingSegmentPreviewResponseDataSampleToJSON(value?: CreateMarketingSegmentPreviewResponseDataSample | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'email': value.email,
		'name': value.name,
		'subscribed': value.subscribed,
	};
}
