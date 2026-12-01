export interface UpdateBuyerWishlistResponseData {
	shareUrl?: string | null;
	id: string;
	name: string;
	isPublic: boolean;
	createdAt: string;
	shareToken?: string | null;
}
export function UpdateBuyerWishlistResponseDataFromJSON(json: any): UpdateBuyerWishlistResponseData {
	return UpdateBuyerWishlistResponseDataFromJSONTyped(json, false);
}
export function UpdateBuyerWishlistResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerWishlistResponseData {
	if (json == null) return json;
	return {
		'shareUrl': json['shareUrl'] ?? undefined,
		'id': json['id'],
		'name': json['name'],
		'isPublic': json['isPublic'],
		'createdAt': json['createdAt'],
		'shareToken': json['shareToken'] ?? undefined,
	};
}
export function UpdateBuyerWishlistResponseDataToJSON(value?: UpdateBuyerWishlistResponseData | null): any {
	if (value == null) return value;
	return {
		'shareUrl': value.shareUrl,
		'id': value.id,
		'name': value.name,
		'isPublic': value.isPublic,
		'createdAt': value.createdAt,
		'shareToken': value.shareToken,
	};
}
