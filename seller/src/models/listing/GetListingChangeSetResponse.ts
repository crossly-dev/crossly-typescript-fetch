import { GetListingChangeSetResponseData, GetListingChangeSetResponseDataFromJSON, GetListingChangeSetResponseDataToJSON } from './GetListingChangeSetResponseData.ts';
export interface GetListingChangeSetResponse {
	data: GetListingChangeSetResponseData;
}
export function GetListingChangeSetResponseFromJSON(json: any): GetListingChangeSetResponse {
	return GetListingChangeSetResponseFromJSONTyped(json, false);
}
export function GetListingChangeSetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingChangeSetResponse {
	if (json == null) return json;
	return {
		'data': GetListingChangeSetResponseDataFromJSON(json['data']),
	};
}
export function GetListingChangeSetResponseToJSON(value?: GetListingChangeSetResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetListingChangeSetResponseDataToJSON(value.data),
	};
}
