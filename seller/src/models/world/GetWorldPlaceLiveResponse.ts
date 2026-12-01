import { exists } from '../../runtime.ts';
import { GetWorldPlaceLiveResponseData, GetWorldPlaceLiveResponseDataFromJSON, GetWorldPlaceLiveResponseDataToJSON } from './GetWorldPlaceLiveResponseData.ts';
export interface GetWorldPlaceLiveResponse {
	data?: GetWorldPlaceLiveResponseData | null;
}
export function GetWorldPlaceLiveResponseFromJSON(json: any): GetWorldPlaceLiveResponse {
	return GetWorldPlaceLiveResponseFromJSONTyped(json, false);
}
export function GetWorldPlaceLiveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceLiveResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetWorldPlaceLiveResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPlaceLiveResponseToJSON(value?: GetWorldPlaceLiveResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPlaceLiveResponseDataToJSON(value.data),
	};
}
