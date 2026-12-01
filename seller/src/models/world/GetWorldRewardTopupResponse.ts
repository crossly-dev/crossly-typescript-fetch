import { GetWorldRewardTopupResponseData, GetWorldRewardTopupResponseDataFromJSON, GetWorldRewardTopupResponseDataToJSON } from './GetWorldRewardTopupResponseData.ts';
export interface GetWorldRewardTopupResponse {
	data: GetWorldRewardTopupResponseData;
}
export function GetWorldRewardTopupResponseFromJSON(json: any): GetWorldRewardTopupResponse {
	return GetWorldRewardTopupResponseFromJSONTyped(json, false);
}
export function GetWorldRewardTopupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRewardTopupResponse {
	if (json == null) return json;
	return {
		'data': GetWorldRewardTopupResponseDataFromJSON(json['data']),
	};
}
export function GetWorldRewardTopupResponseToJSON(value?: GetWorldRewardTopupResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldRewardTopupResponseDataToJSON(value.data),
	};
}
