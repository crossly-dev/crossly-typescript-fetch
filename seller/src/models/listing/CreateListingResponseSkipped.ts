export interface CreateListingResponseSkipped {
	platform: string;
	reason: string;
	code?: string | null;
}
export function CreateListingResponseSkippedFromJSON(json: any): CreateListingResponseSkipped {
	return CreateListingResponseSkippedFromJSONTyped(json, false);
}
export function CreateListingResponseSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingResponseSkipped {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'reason': json['reason'],
		'code': json['code'] ?? undefined,
	};
}
export function CreateListingResponseSkippedToJSON(value?: CreateListingResponseSkipped | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'reason': value.reason,
		'code': value.code,
	};
}
