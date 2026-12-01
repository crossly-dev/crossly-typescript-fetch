export interface GetVaultMarketShareSeryPerkResponseViewingDaysMyBooking {
	id: string;
	guests: number;
}
export function GetVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSON(json: any): GetVaultMarketShareSeryPerkResponseViewingDaysMyBooking {
	return GetVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryPerkResponseViewingDaysMyBooking {
	if (json == null) return json;
	return {
		'id': json['id'],
		'guests': json['guests'],
	};
}
export function GetVaultMarketShareSeryPerkResponseViewingDaysMyBookingToJSON(value?: GetVaultMarketShareSeryPerkResponseViewingDaysMyBooking | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'guests': value.guests,
	};
}
