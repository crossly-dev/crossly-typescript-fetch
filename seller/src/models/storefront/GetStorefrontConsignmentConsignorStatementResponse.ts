import { GetStorefrontConsignmentConsignorStatementResponseData, GetStorefrontConsignmentConsignorStatementResponseDataFromJSON, GetStorefrontConsignmentConsignorStatementResponseDataToJSON } from './GetStorefrontConsignmentConsignorStatementResponseData.ts';
export interface GetStorefrontConsignmentConsignorStatementResponse {
	data: GetStorefrontConsignmentConsignorStatementResponseData;
}
export function GetStorefrontConsignmentConsignorStatementResponseFromJSON(json: any): GetStorefrontConsignmentConsignorStatementResponse {
	return GetStorefrontConsignmentConsignorStatementResponseFromJSONTyped(json, false);
}
export function GetStorefrontConsignmentConsignorStatementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentConsignorStatementResponse {
	if (json == null) return json;
	return {
		'data': GetStorefrontConsignmentConsignorStatementResponseDataFromJSON(json['data']),
	};
}
export function GetStorefrontConsignmentConsignorStatementResponseToJSON(value?: GetStorefrontConsignmentConsignorStatementResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStorefrontConsignmentConsignorStatementResponseDataToJSON(value.data),
	};
}
