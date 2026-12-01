export interface GetWorldManageVisitorResponseDataShop {
	sceneId: string;
	name: string;
	visibility: string;
	publicSlug?: string | null;
}
export function GetWorldManageVisitorResponseDataShopFromJSON(json: any): GetWorldManageVisitorResponseDataShop {
	return GetWorldManageVisitorResponseDataShopFromJSONTyped(json, false);
}
export function GetWorldManageVisitorResponseDataShopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageVisitorResponseDataShop {
	if (json == null) return json;
	return {
		'sceneId': json['sceneId'],
		'name': json['name'],
		'visibility': json['visibility'],
		'publicSlug': json['publicSlug'] ?? undefined,
	};
}
export function GetWorldManageVisitorResponseDataShopToJSON(value?: GetWorldManageVisitorResponseDataShop | null): any {
	if (value == null) return value;
	return {
		'sceneId': value.sceneId,
		'name': value.name,
		'visibility': value.visibility,
		'publicSlug': value.publicSlug,
	};
}
