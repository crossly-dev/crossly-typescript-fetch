export interface GetWorldAttendantResponseDataAttendantAllowedActionsOffers {
	enabled: boolean;
	maxDiscountBps: number;
}
export function GetWorldAttendantResponseDataAttendantAllowedActionsOffersFromJSON(json: any): GetWorldAttendantResponseDataAttendantAllowedActionsOffers {
	return GetWorldAttendantResponseDataAttendantAllowedActionsOffersFromJSONTyped(json, false);
}
export function GetWorldAttendantResponseDataAttendantAllowedActionsOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantAllowedActionsOffers {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'maxDiscountBps': json['maxDiscountBps'],
	};
}
export function GetWorldAttendantResponseDataAttendantAllowedActionsOffersToJSON(value?: GetWorldAttendantResponseDataAttendantAllowedActionsOffers | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'maxDiscountBps': value.maxDiscountBps,
	};
}
