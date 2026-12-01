export interface UpdateWorldQuestPinRequest {
	pin: string | null;
}
export function UpdateWorldQuestPinRequestFromJSON(json: any): UpdateWorldQuestPinRequest {
	return UpdateWorldQuestPinRequestFromJSONTyped(json, false);
}
export function UpdateWorldQuestPinRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldQuestPinRequest {
	if (json == null) return json;
	return {
		'pin': json['pin'],
	};
}
export function UpdateWorldQuestPinRequestToJSON(value?: UpdateWorldQuestPinRequest | null): any {
	if (value == null) return value;
	return {
		'pin': value.pin,
	};
}
