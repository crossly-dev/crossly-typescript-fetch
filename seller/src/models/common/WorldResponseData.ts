import { exists } from '../../runtime.ts';
import { WorldResponseDataMessages, WorldResponseDataMessagesFromJSON, WorldResponseDataMessagesToJSON } from './WorldResponseDataMessages.ts';
import { WorldResponseDataSaid, WorldResponseDataSaidFromJSON, WorldResponseDataSaidToJSON } from './WorldResponseDataSaid.ts';
export interface WorldResponseData {
	messages: Array<WorldResponseDataMessages>;
	said?: WorldResponseDataSaid | null;
}
export function WorldResponseDataFromJSON(json: any): WorldResponseData {
	return WorldResponseDataFromJSONTyped(json, false);
}
export function WorldResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldResponseData {
	if (json == null) return json;
	return {
		'messages': ((json['messages'] as Array<any>).map(WorldResponseDataMessagesFromJSON)),
		'said': !exists(json, 'said') ? undefined : WorldResponseDataSaidFromJSON(json['said']),
	};
}
export function WorldResponseDataToJSON(value?: WorldResponseData | null): any {
	if (value == null) return value;
	return {
		'messages': ((value.messages as Array<any>).map(WorldResponseDataMessagesToJSON)),
		'said': WorldResponseDataSaidToJSON(value.said),
	};
}
