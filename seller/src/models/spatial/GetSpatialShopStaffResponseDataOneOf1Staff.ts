export interface GetSpatialShopStaffResponseDataOneOf1Staff {
	pending: boolean;
	acceptedAt?: string | null;
	wagePaidThrough?: string | null;
	grantId: string;
	userId?: string | null;
	name?: string | null;
	wageWeeklyCents?: number | null;
}
export function GetSpatialShopStaffResponseDataOneOf1StaffFromJSON(json: any): GetSpatialShopStaffResponseDataOneOf1Staff {
	return GetSpatialShopStaffResponseDataOneOf1StaffFromJSONTyped(json, false);
}
export function GetSpatialShopStaffResponseDataOneOf1StaffFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialShopStaffResponseDataOneOf1Staff {
	if (json == null) return json;
	return {
		'pending': json['pending'],
		'acceptedAt': json['acceptedAt'] ?? undefined,
		'wagePaidThrough': json['wagePaidThrough'] ?? undefined,
		'grantId': json['grantId'],
		'userId': json['userId'] ?? undefined,
		'name': json['name'] ?? undefined,
		'wageWeeklyCents': json['wageWeeklyCents'] ?? undefined,
	};
}
export function GetSpatialShopStaffResponseDataOneOf1StaffToJSON(value?: GetSpatialShopStaffResponseDataOneOf1Staff | null): any {
	if (value == null) return value;
	return {
		'pending': value.pending,
		'acceptedAt': value.acceptedAt,
		'wagePaidThrough': value.wagePaidThrough,
		'grantId': value.grantId,
		'userId': value.userId,
		'name': value.name,
		'wageWeeklyCents': value.wageWeeklyCents,
	};
}
