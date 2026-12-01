import { GetProductionEarningResponseEarnings, GetProductionEarningResponseEarningsFromJSON, GetProductionEarningResponseEarningsToJSON } from './GetProductionEarningResponseEarnings.ts';
export interface GetProductionEarningResponse {
	earnings: GetProductionEarningResponseEarnings;
}
export function GetProductionEarningResponseFromJSON(json: any): GetProductionEarningResponse {
	return GetProductionEarningResponseFromJSONTyped(json, false);
}
export function GetProductionEarningResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionEarningResponse {
	if (json == null) return json;
	return {
		'earnings': GetProductionEarningResponseEarningsFromJSON(json['earnings']),
	};
}
export function GetProductionEarningResponseToJSON(value?: GetProductionEarningResponse | null): any {
	if (value == null) return value;
	return {
		'earnings': GetProductionEarningResponseEarningsToJSON(value.earnings),
	};
}
