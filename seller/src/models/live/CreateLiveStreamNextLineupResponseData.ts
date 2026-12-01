import { UpdateLiveStreamLineupItem, UpdateLiveStreamLineupItemFromJSON, UpdateLiveStreamLineupItemToJSON } from './UpdateLiveStreamLineupItem.ts';
export interface CreateLiveStreamNextLineupResponseData {
	items: Array<UpdateLiveStreamLineupItem>;
	streamId: string;
	streamTitle: string;
	scheduledAt: string;
	platformListingId: string;
}
export function CreateLiveStreamNextLineupResponseDataFromJSON(json: any): CreateLiveStreamNextLineupResponseData {
	return CreateLiveStreamNextLineupResponseDataFromJSONTyped(json, false);
}
export function CreateLiveStreamNextLineupResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamNextLineupResponseData {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(UpdateLiveStreamLineupItemFromJSON)),
		'streamId': json['streamId'],
		'streamTitle': json['streamTitle'],
		'scheduledAt': json['scheduledAt'],
		'platformListingId': json['platformListingId'],
	};
}
export function CreateLiveStreamNextLineupResponseDataToJSON(value?: CreateLiveStreamNextLineupResponseData | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(UpdateLiveStreamLineupItemToJSON)),
		'streamId': value.streamId,
		'streamTitle': value.streamTitle,
		'scheduledAt': value.scheduledAt,
		'platformListingId': value.platformListingId,
	};
}
