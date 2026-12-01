import { GetWeb3StakingResponseData, GetWeb3StakingResponseDataFromJSON, GetWeb3StakingResponseDataToJSON } from './GetWeb3StakingResponseData.ts';
export interface GetWeb3StakingResponse {
	data: GetWeb3StakingResponseData;
}
export function GetWeb3StakingResponseFromJSON(json: any): GetWeb3StakingResponse {
	return GetWeb3StakingResponseFromJSONTyped(json, false);
}
export function GetWeb3StakingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3StakingResponse {
	if (json == null) return json;
	return {
		'data': GetWeb3StakingResponseDataFromJSON(json['data']),
	};
}
export function GetWeb3StakingResponseToJSON(value?: GetWeb3StakingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWeb3StakingResponseDataToJSON(value.data),
	};
}
