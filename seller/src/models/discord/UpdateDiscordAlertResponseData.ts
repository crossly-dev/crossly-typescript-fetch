import { GetDiscordResponseDataAlerts, GetDiscordResponseDataAlertsFromJSON, GetDiscordResponseDataAlertsToJSON } from './GetDiscordResponseDataAlerts.ts';
export interface UpdateDiscordAlertResponseData {
	alerts: GetDiscordResponseDataAlerts;
}
export function UpdateDiscordAlertResponseDataFromJSON(json: any): UpdateDiscordAlertResponseData {
	return UpdateDiscordAlertResponseDataFromJSONTyped(json, false);
}
export function UpdateDiscordAlertResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDiscordAlertResponseData {
	if (json == null) return json;
	return {
		'alerts': GetDiscordResponseDataAlertsFromJSON(json['alerts']),
	};
}
export function UpdateDiscordAlertResponseDataToJSON(value?: UpdateDiscordAlertResponseData | null): any {
	if (value == null) return value;
	return {
		'alerts': GetDiscordResponseDataAlertsToJSON(value.alerts),
	};
}
