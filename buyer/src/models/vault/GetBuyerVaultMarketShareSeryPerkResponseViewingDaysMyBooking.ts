export interface GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBooking {
	id: string;
	guests: number;
}
export function GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSON(json: any): GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBooking {
	return GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBooking {
	if (json == null) return json;
	return {
		'id': json['id'],
		'guests': json['guests'],
	};
}
export function GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBookingToJSON(value?: GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBooking | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'guests': value.guests,
	};
}
