export interface CreateListingUnscheduleRequest {
	verb?: CreateListingUnscheduleRequestVerbEnum;
	actionId?: string;
}
export enum CreateListingUnscheduleRequestVerbEnum {
	Publish = 'publish',
	Delist = 'delist',
	Relist = 'relist'
}
export function CreateListingUnscheduleRequestFromJSON(json: any): CreateListingUnscheduleRequest {
	return CreateListingUnscheduleRequestFromJSONTyped(json, false);
}
export function CreateListingUnscheduleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingUnscheduleRequest {
	if (json == null) return json;
	return {
		'verb': json['verb'] ?? undefined,
		'actionId': json['actionId'] ?? undefined,
	};
}
export function CreateListingUnscheduleRequestToJSON(value?: CreateListingUnscheduleRequest | null): any {
	if (value == null) return value;
	return {
		'verb': value.verb,
		'actionId': value.actionId,
	};
}
