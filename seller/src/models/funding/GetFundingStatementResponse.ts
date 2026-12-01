import { GetFundingStatementResponseData, GetFundingStatementResponseDataFromJSON, GetFundingStatementResponseDataToJSON } from './GetFundingStatementResponseData.ts';
export interface GetFundingStatementResponse {
	data: GetFundingStatementResponseData;
}
export function GetFundingStatementResponseFromJSON(json: any): GetFundingStatementResponse {
	return GetFundingStatementResponseFromJSONTyped(json, false);
}
export function GetFundingStatementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingStatementResponse {
	if (json == null) return json;
	return {
		'data': GetFundingStatementResponseDataFromJSON(json['data']),
	};
}
export function GetFundingStatementResponseToJSON(value?: GetFundingStatementResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetFundingStatementResponseDataToJSON(value.data),
	};
}
