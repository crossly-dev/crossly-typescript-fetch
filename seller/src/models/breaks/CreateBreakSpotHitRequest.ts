export interface CreateBreakSpotHitRequest {
	hits: string;
}
export function CreateBreakSpotHitRequestFromJSON(json: any): CreateBreakSpotHitRequest {
	return CreateBreakSpotHitRequestFromJSONTyped(json, false);
}
export function CreateBreakSpotHitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBreakSpotHitRequest {
	if (json == null) return json;
	return {
		'hits': json['hits'],
	};
}
export function CreateBreakSpotHitRequestToJSON(value?: CreateBreakSpotHitRequest | null): any {
	if (value == null) return value;
	return {
		'hits': value.hits,
	};
}
