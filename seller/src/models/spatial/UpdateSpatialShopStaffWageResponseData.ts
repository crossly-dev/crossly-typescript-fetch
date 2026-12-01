export interface UpdateSpatialShopStaffWageResponseData {
	grantId: string;
	wageWeeklyCents?: number | null;
}
export function UpdateSpatialShopStaffWageResponseDataFromJSON(json: any): UpdateSpatialShopStaffWageResponseData {
	return UpdateSpatialShopStaffWageResponseDataFromJSONTyped(json, false);
}
export function UpdateSpatialShopStaffWageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialShopStaffWageResponseData {
	if (json == null) return json;
	return {
		'grantId': json['grantId'],
		'wageWeeklyCents': json['wageWeeklyCents'] ?? undefined,
	};
}
export function UpdateSpatialShopStaffWageResponseDataToJSON(value?: UpdateSpatialShopStaffWageResponseData | null): any {
	if (value == null) return value;
	return {
		'grantId': value.grantId,
		'wageWeeklyCents': value.wageWeeklyCents,
	};
}
