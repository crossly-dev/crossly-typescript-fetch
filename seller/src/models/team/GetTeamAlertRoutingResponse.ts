import { GetTeamAlertRoutingResponseData, GetTeamAlertRoutingResponseDataFromJSON, GetTeamAlertRoutingResponseDataToJSON } from './GetTeamAlertRoutingResponseData.ts';
export interface GetTeamAlertRoutingResponse {
	data: GetTeamAlertRoutingResponseData;
}
export function GetTeamAlertRoutingResponseFromJSON(json: any): GetTeamAlertRoutingResponse {
	return GetTeamAlertRoutingResponseFromJSONTyped(json, false);
}
export function GetTeamAlertRoutingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamAlertRoutingResponse {
	if (json == null) return json;
	return {
		'data': GetTeamAlertRoutingResponseDataFromJSON(json['data']),
	};
}
export function GetTeamAlertRoutingResponseToJSON(value?: GetTeamAlertRoutingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTeamAlertRoutingResponseDataToJSON(value.data),
	};
}
