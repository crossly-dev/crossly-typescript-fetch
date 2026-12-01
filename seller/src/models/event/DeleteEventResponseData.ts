import { exists } from '../../runtime.ts';
import { DeleteEventResponseDataEvent, DeleteEventResponseDataEventFromJSON, DeleteEventResponseDataEventToJSON } from './DeleteEventResponseDataEvent.ts';
export interface DeleteEventResponseData {
	deleted: boolean;
	event?: DeleteEventResponseDataEvent | null;
}
export function DeleteEventResponseDataFromJSON(json: any): DeleteEventResponseData {
	return DeleteEventResponseDataFromJSONTyped(json, false);
}
export function DeleteEventResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteEventResponseData {
	if (json == null) return json;
	return {
		'deleted': json['deleted'],
		'event': !exists(json, 'event') ? undefined : DeleteEventResponseDataEventFromJSON(json['event']),
	};
}
export function DeleteEventResponseDataToJSON(value?: DeleteEventResponseData | null): any {
	if (value == null) return value;
	return {
		'deleted': value.deleted,
		'event': DeleteEventResponseDataEventToJSON(value.event),
	};
}
