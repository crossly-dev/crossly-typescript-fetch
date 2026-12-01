import { GetWorldRailResponse, GetWorldRailResponseFromJSON, GetWorldRailResponseToJSON } from './GetWorldRailResponse.ts';
export interface GetWorldBillingRailResponse {
	data: GetWorldRailResponse;
}
export function GetWorldBillingRailResponseFromJSON(json: any): GetWorldBillingRailResponse {
	return GetWorldBillingRailResponseFromJSONTyped(json, false);
}
export function GetWorldBillingRailResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldBillingRailResponse {
	if (json == null) return json;
	return {
		'data': GetWorldRailResponseFromJSON(json['data']),
	};
}
export function GetWorldBillingRailResponseToJSON(value?: GetWorldBillingRailResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldRailResponseToJSON(value.data),
	};
}
