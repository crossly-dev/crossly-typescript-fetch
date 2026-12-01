export interface CreateListingEvent2Request {
	events: Array<any>;
}
export function CreateListingEvent2RequestFromJSON(json: any): CreateListingEvent2Request {
	return CreateListingEvent2RequestFromJSONTyped(json, false);
}
export function CreateListingEvent2RequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingEvent2Request {
	if (json == null) return json;
	return {
		'events': json['events'],
	};
}
export function CreateListingEvent2RequestToJSON(value?: CreateListingEvent2Request | null): any {
	if (value == null) return value;
	return {
		'events': value.events,
	};
}
