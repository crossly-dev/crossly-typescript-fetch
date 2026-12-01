export interface UpdateWorldQuestPinResponseData {
	wearing?: string | null;
}
export function UpdateWorldQuestPinResponseDataFromJSON(json: any): UpdateWorldQuestPinResponseData {
	return UpdateWorldQuestPinResponseDataFromJSONTyped(json, false);
}
export function UpdateWorldQuestPinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldQuestPinResponseData {
	if (json == null) return json;
	return {
		'wearing': json['wearing'] ?? undefined,
	};
}
export function UpdateWorldQuestPinResponseDataToJSON(value?: UpdateWorldQuestPinResponseData | null): any {
	if (value == null) return value;
	return {
		'wearing': value.wearing,
	};
}
