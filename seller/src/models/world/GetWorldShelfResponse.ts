import { exists } from '../../runtime.ts';
import { GetWorldShelfResponseData, GetWorldShelfResponseDataFromJSON, GetWorldShelfResponseDataToJSON } from './GetWorldShelfResponseData.ts';
export interface GetWorldShelfResponse {
	data?: GetWorldShelfResponseData | null;
}
export function GetWorldShelfResponseFromJSON(json: any): GetWorldShelfResponse {
	return GetWorldShelfResponseFromJSONTyped(json, false);
}
export function GetWorldShelfResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldShelfResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetWorldShelfResponseDataFromJSON(json['data']),
	};
}
export function GetWorldShelfResponseToJSON(value?: GetWorldShelfResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldShelfResponseDataToJSON(value.data),
	};
}
