export interface GetRentalSettingResponseDataDefaultsPhotosOut {
	count: number;
	guidance?: string | null;
}
export function GetRentalSettingResponseDataDefaultsPhotosOutFromJSON(json: any): GetRentalSettingResponseDataDefaultsPhotosOut {
	return GetRentalSettingResponseDataDefaultsPhotosOutFromJSONTyped(json, false);
}
export function GetRentalSettingResponseDataDefaultsPhotosOutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsPhotosOut {
	if (json == null) return json;
	return {
		'count': json['count'],
		'guidance': json['guidance'] ?? undefined,
	};
}
export function GetRentalSettingResponseDataDefaultsPhotosOutToJSON(value?: GetRentalSettingResponseDataDefaultsPhotosOut | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'guidance': value.guidance,
	};
}
