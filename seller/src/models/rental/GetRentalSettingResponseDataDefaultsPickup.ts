export interface GetRentalSettingResponseDataDefaultsPickup {
	enabled: boolean;
	address?: string | null;
	windows?: string | null;
}
export function GetRentalSettingResponseDataDefaultsPickupFromJSON(json: any): GetRentalSettingResponseDataDefaultsPickup {
	return GetRentalSettingResponseDataDefaultsPickupFromJSONTyped(json, false);
}
export function GetRentalSettingResponseDataDefaultsPickupFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsPickup {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'address': json['address'] ?? undefined,
		'windows': json['windows'] ?? undefined,
	};
}
export function GetRentalSettingResponseDataDefaultsPickupToJSON(value?: GetRentalSettingResponseDataDefaultsPickup | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'address': value.address,
		'windows': value.windows,
	};
}
