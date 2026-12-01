import { UpdateTeamAlertRoutingResponseData, UpdateTeamAlertRoutingResponseDataFromJSON, UpdateTeamAlertRoutingResponseDataToJSON } from './UpdateTeamAlertRoutingResponseData.ts';
export interface UpdateTeamAlertRoutingResponse {
	data: UpdateTeamAlertRoutingResponseData;
}
export function UpdateTeamAlertRoutingResponseFromJSON(json: any): UpdateTeamAlertRoutingResponse {
	return UpdateTeamAlertRoutingResponseFromJSONTyped(json, false);
}
export function UpdateTeamAlertRoutingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamAlertRoutingResponse {
	if (json == null) return json;
	return {
		'data': UpdateTeamAlertRoutingResponseDataFromJSON(json['data']),
	};
}
export function UpdateTeamAlertRoutingResponseToJSON(value?: UpdateTeamAlertRoutingResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateTeamAlertRoutingResponseDataToJSON(value.data),
	};
}
