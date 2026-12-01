export interface GetRentalSettingResponseDataDefaultsBuyout {
	enabled: boolean;
	priceCents?: number | null;
	creditBps: number;
}
export function GetRentalSettingResponseDataDefaultsBuyoutFromJSON(json: any): GetRentalSettingResponseDataDefaultsBuyout {
	return GetRentalSettingResponseDataDefaultsBuyoutFromJSONTyped(json, false);
}
export function GetRentalSettingResponseDataDefaultsBuyoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsBuyout {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'priceCents': json['priceCents'] ?? undefined,
		'creditBps': json['creditBps'],
	};
}
export function GetRentalSettingResponseDataDefaultsBuyoutToJSON(value?: GetRentalSettingResponseDataDefaultsBuyout | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'priceCents': value.priceCents,
		'creditBps': value.creditBps,
	};
}
