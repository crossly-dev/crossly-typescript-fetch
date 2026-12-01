export interface GetWorldAttendantResponseDataAttendantAllowedActionsHolds {
	enabled: boolean;
	minutes: number;
}
export function GetWorldAttendantResponseDataAttendantAllowedActionsHoldsFromJSON(json: any): GetWorldAttendantResponseDataAttendantAllowedActionsHolds {
	return GetWorldAttendantResponseDataAttendantAllowedActionsHoldsFromJSONTyped(json, false);
}
export function GetWorldAttendantResponseDataAttendantAllowedActionsHoldsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantAllowedActionsHolds {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'minutes': json['minutes'],
	};
}
export function GetWorldAttendantResponseDataAttendantAllowedActionsHoldsToJSON(value?: GetWorldAttendantResponseDataAttendantAllowedActionsHolds | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'minutes': value.minutes,
	};
}
