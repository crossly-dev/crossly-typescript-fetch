export interface UpdateBrandingBrandSellerRequest {
	sellerUserId: string;
	status: UpdateBrandingBrandSellerRequestStatusEnum;
	note?: string | null;
}
export enum UpdateBrandingBrandSellerRequestStatusEnum {
	Active = 'active',
	Revoked = 'revoked'
}
export function UpdateBrandingBrandSellerRequestFromJSON(json: any): UpdateBrandingBrandSellerRequest {
	return UpdateBrandingBrandSellerRequestFromJSONTyped(json, false);
}
export function UpdateBrandingBrandSellerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingBrandSellerRequest {
	if (json == null) return json;
	return {
		'sellerUserId': json['sellerUserId'],
		'status': json['status'],
		'note': json['note'] ?? undefined,
	};
}
export function UpdateBrandingBrandSellerRequestToJSON(value?: UpdateBrandingBrandSellerRequest | null): any {
	if (value == null) return value;
	return {
		'sellerUserId': value.sellerUserId,
		'status': value.status,
		'note': value.note,
	};
}
