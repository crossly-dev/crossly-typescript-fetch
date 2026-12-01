import { PassportDraftResponseData, PassportDraftResponseDataFromJSON, PassportDraftResponseDataToJSON } from './PassportDraftResponseData.ts';
export interface PassportDraftResponse {
	data: PassportDraftResponseData;
}
export function PassportDraftResponseFromJSON(json: any): PassportDraftResponse {
	return PassportDraftResponseFromJSONTyped(json, false);
}
export function PassportDraftResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): PassportDraftResponse {
	if (json == null) return json;
	return {
		'data': PassportDraftResponseDataFromJSON(json['data']),
	};
}
export function PassportDraftResponseToJSON(value?: PassportDraftResponse | null): any {
	if (value == null) return value;
	return {
		'data': PassportDraftResponseDataToJSON(value.data),
	};
}
