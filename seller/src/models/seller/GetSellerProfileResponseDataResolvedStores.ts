export interface GetSellerProfileResponseDataResolvedStores {
	id: string;
	name: string;
	slug: string;
	isDefault?: boolean | null;
	path?: string | null;
	logoUrl?: string | null;
	bannerUrl?: string | null;
}
export function GetSellerProfileResponseDataResolvedStoresFromJSON(json: any): GetSellerProfileResponseDataResolvedStores {
	return GetSellerProfileResponseDataResolvedStoresFromJSONTyped(json, false);
}
export function GetSellerProfileResponseDataResolvedStoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedStores {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'slug': json['slug'],
		'isDefault': json['isDefault'] ?? undefined,
		'path': json['path'] ?? undefined,
		'logoUrl': json['logoUrl'] ?? undefined,
		'bannerUrl': json['bannerUrl'] ?? undefined,
	};
}
export function GetSellerProfileResponseDataResolvedStoresToJSON(value?: GetSellerProfileResponseDataResolvedStores | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'slug': value.slug,
		'isDefault': value.isDefault,
		'path': value.path,
		'logoUrl': value.logoUrl,
		'bannerUrl': value.bannerUrl,
	};
}
