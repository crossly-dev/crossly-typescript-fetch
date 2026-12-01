export interface CreateLiveStreamClipRequest {
	startSec: any | null;
	endSec: any | null;
	title?: string;
	listingIds?: Array<string>;
}
export function CreateLiveStreamClipRequestFromJSON(json: any): CreateLiveStreamClipRequest {
	return CreateLiveStreamClipRequestFromJSONTyped(json, false);
}
export function CreateLiveStreamClipRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamClipRequest {
	if (json == null) return json;
	return {
		'startSec': json['startSec'],
		'endSec': json['endSec'],
		'title': json['title'] ?? undefined,
		'listingIds': json['listingIds'] ?? undefined,
	};
}
export function CreateLiveStreamClipRequestToJSON(value?: CreateLiveStreamClipRequest | null): any {
	if (value == null) return value;
	return {
		'startSec': value.startSec,
		'endSec': value.endSec,
		'title': value.title,
		'listingIds': value.listingIds,
	};
}
