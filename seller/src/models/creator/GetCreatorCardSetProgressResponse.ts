import { GetCreatorCardSetProgressResponseData, GetCreatorCardSetProgressResponseDataFromJSON, GetCreatorCardSetProgressResponseDataToJSON } from './GetCreatorCardSetProgressResponseData.ts';
export interface GetCreatorCardSetProgressResponse {
	data: GetCreatorCardSetProgressResponseData;
}
export function GetCreatorCardSetProgressResponseFromJSON(json: any): GetCreatorCardSetProgressResponse {
	return GetCreatorCardSetProgressResponseFromJSONTyped(json, false);
}
export function GetCreatorCardSetProgressResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCardSetProgressResponse {
	if (json == null) return json;
	return {
		'data': GetCreatorCardSetProgressResponseDataFromJSON(json['data']),
	};
}
export function GetCreatorCardSetProgressResponseToJSON(value?: GetCreatorCardSetProgressResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCreatorCardSetProgressResponseDataToJSON(value.data),
	};
}
