import { ListLiveStreamClipsItem, ListLiveStreamClipsItemFromJSON, ListLiveStreamClipsItemToJSON } from './ListLiveStreamClipsItem.ts';
export interface CreateLiveStreamClipResponse {
	data: ListLiveStreamClipsItem;
}
export function CreateLiveStreamClipResponseFromJSON(json: any): CreateLiveStreamClipResponse {
	return CreateLiveStreamClipResponseFromJSONTyped(json, false);
}
export function CreateLiveStreamClipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamClipResponse {
	if (json == null) return json;
	return {
		'data': ListLiveStreamClipsItemFromJSON(json['data']),
	};
}
export function CreateLiveStreamClipResponseToJSON(value?: CreateLiveStreamClipResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListLiveStreamClipsItemToJSON(value.data),
	};
}
