import { GetWorldStudioClassResponseData, GetWorldStudioClassResponseDataFromJSON, GetWorldStudioClassResponseDataToJSON } from './GetWorldStudioClassResponseData.ts';
export interface GetWorldStudioClassResponse {
	data: GetWorldStudioClassResponseData;
}
export function GetWorldStudioClassResponseFromJSON(json: any): GetWorldStudioClassResponse {
	return GetWorldStudioClassResponseFromJSONTyped(json, false);
}
export function GetWorldStudioClassResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStudioClassResponse {
	if (json == null) return json;
	return {
		'data': GetWorldStudioClassResponseDataFromJSON(json['data']),
	};
}
export function GetWorldStudioClassResponseToJSON(value?: GetWorldStudioClassResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldStudioClassResponseDataToJSON(value.data),
	};
}
