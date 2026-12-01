import { UpdateWorldQuestPinResponseData, UpdateWorldQuestPinResponseDataFromJSON, UpdateWorldQuestPinResponseDataToJSON } from './UpdateWorldQuestPinResponseData.ts';
export interface UpdateWorldQuestPinResponse {
	data: UpdateWorldQuestPinResponseData;
}
export function UpdateWorldQuestPinResponseFromJSON(json: any): UpdateWorldQuestPinResponse {
	return UpdateWorldQuestPinResponseFromJSONTyped(json, false);
}
export function UpdateWorldQuestPinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldQuestPinResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldQuestPinResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldQuestPinResponseToJSON(value?: UpdateWorldQuestPinResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldQuestPinResponseDataToJSON(value.data),
	};
}
