import { GetWorldGameMineAssetsUsedResponseData, GetWorldGameMineAssetsUsedResponseDataFromJSON, GetWorldGameMineAssetsUsedResponseDataToJSON } from './GetWorldGameMineAssetsUsedResponseData.ts';
export interface GetWorldGameMineAssetsUsedResponse {
	data: GetWorldGameMineAssetsUsedResponseData;
}
export function GetWorldGameMineAssetsUsedResponseFromJSON(json: any): GetWorldGameMineAssetsUsedResponse {
	return GetWorldGameMineAssetsUsedResponseFromJSONTyped(json, false);
}
export function GetWorldGameMineAssetsUsedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineAssetsUsedResponse {
	if (json == null) return json;
	return {
		'data': GetWorldGameMineAssetsUsedResponseDataFromJSON(json['data']),
	};
}
export function GetWorldGameMineAssetsUsedResponseToJSON(value?: GetWorldGameMineAssetsUsedResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldGameMineAssetsUsedResponseDataToJSON(value.data),
	};
}
