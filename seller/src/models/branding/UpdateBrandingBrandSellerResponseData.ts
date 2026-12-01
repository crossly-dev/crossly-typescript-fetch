import { exists } from '../../runtime.ts';
export interface UpdateBrandingBrandSellerResponseData {
	id: string;
	createdAt: Date;
	status: string;
	storefrontId?: string | null;
	note?: string | null;
	sellerUserId: string;
	partnerId: string;
	decidedAt?: Date | null;
}
export function UpdateBrandingBrandSellerResponseDataFromJSON(json: any): UpdateBrandingBrandSellerResponseData {
	return UpdateBrandingBrandSellerResponseDataFromJSONTyped(json, false);
}
export function UpdateBrandingBrandSellerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingBrandSellerResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'status': json['status'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'note': json['note'] ?? undefined,
		'sellerUserId': json['sellerUserId'],
		'partnerId': json['partnerId'],
		'decidedAt': !exists(json, 'decidedAt') ? undefined : (json['decidedAt'] === null ? null : new Date(json['decidedAt'])),
	};
}
export function UpdateBrandingBrandSellerResponseDataToJSON(value?: UpdateBrandingBrandSellerResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'status': value.status,
		'storefrontId': value.storefrontId,
		'note': value.note,
		'sellerUserId': value.sellerUserId,
		'partnerId': value.partnerId,
		'decidedAt': value.decidedAt === undefined ? undefined : (value.decidedAt === null ? null : value.decidedAt.toISOString()),
	};
}
