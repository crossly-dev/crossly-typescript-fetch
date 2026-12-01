export interface GetSellerProfileResponseDataResolvedPersonVacation {
	on: boolean;
	message?: string | null;
	until?: string | null;
}
export function GetSellerProfileResponseDataResolvedPersonVacationFromJSON(json: any): GetSellerProfileResponseDataResolvedPersonVacation {
	return GetSellerProfileResponseDataResolvedPersonVacationFromJSONTyped(json, false);
}
export function GetSellerProfileResponseDataResolvedPersonVacationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedPersonVacation {
	if (json == null) return json;
	return {
		'on': json['on'],
		'message': json['message'] ?? undefined,
		'until': json['until'] ?? undefined,
	};
}
export function GetSellerProfileResponseDataResolvedPersonVacationToJSON(value?: GetSellerProfileResponseDataResolvedPersonVacation | null): any {
	if (value == null) return value;
	return {
		'on': value.on,
		'message': value.message,
		'until': value.until,
	};
}
