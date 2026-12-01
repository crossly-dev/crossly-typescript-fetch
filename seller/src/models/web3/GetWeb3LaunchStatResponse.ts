import { GetWeb3LaunchStatResponseData, GetWeb3LaunchStatResponseDataFromJSON, GetWeb3LaunchStatResponseDataToJSON } from './GetWeb3LaunchStatResponseData.ts';
export interface GetWeb3LaunchStatResponse {
	data: GetWeb3LaunchStatResponseData;
}
export function GetWeb3LaunchStatResponseFromJSON(json: any): GetWeb3LaunchStatResponse {
	return GetWeb3LaunchStatResponseFromJSONTyped(json, false);
}
export function GetWeb3LaunchStatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3LaunchStatResponse {
	if (json == null) return json;
	return {
		'data': GetWeb3LaunchStatResponseDataFromJSON(json['data']),
	};
}
export function GetWeb3LaunchStatResponseToJSON(value?: GetWeb3LaunchStatResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWeb3LaunchStatResponseDataToJSON(value.data),
	};
}
