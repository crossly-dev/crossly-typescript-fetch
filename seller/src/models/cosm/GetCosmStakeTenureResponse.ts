import { GetCosmStakeTenureResponseData, GetCosmStakeTenureResponseDataFromJSON, GetCosmStakeTenureResponseDataToJSON } from './GetCosmStakeTenureResponseData.ts';
export interface GetCosmStakeTenureResponse {
	data: GetCosmStakeTenureResponseData;
}
export function GetCosmStakeTenureResponseFromJSON(json: any): GetCosmStakeTenureResponse {
	return GetCosmStakeTenureResponseFromJSONTyped(json, false);
}
export function GetCosmStakeTenureResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmStakeTenureResponse {
	if (json == null) return json;
	return {
		'data': GetCosmStakeTenureResponseDataFromJSON(json['data']),
	};
}
export function GetCosmStakeTenureResponseToJSON(value?: GetCosmStakeTenureResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCosmStakeTenureResponseDataToJSON(value.data),
	};
}
