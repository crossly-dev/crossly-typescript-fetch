export interface CreateCompWatchlistRequest {
	name: string;
	brand?: any | null;
	categoryMain?: any | null;
	platform?: any | null;
	condition?: any | null;
	minPrice?: number | null;
	maxPrice?: number | null;
}
export function CreateCompWatchlistRequestFromJSON(json: any): CreateCompWatchlistRequest {
	return CreateCompWatchlistRequestFromJSONTyped(json, false);
}
export function CreateCompWatchlistRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCompWatchlistRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'brand': json['brand'] ?? undefined,
		'categoryMain': json['categoryMain'] ?? undefined,
		'platform': json['platform'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'minPrice': json['minPrice'] ?? undefined,
		'maxPrice': json['maxPrice'] ?? undefined,
	};
}
export function CreateCompWatchlistRequestToJSON(value?: CreateCompWatchlistRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'brand': value.brand,
		'categoryMain': value.categoryMain,
		'platform': value.platform,
		'condition': value.condition,
		'minPrice': value.minPrice,
		'maxPrice': value.maxPrice,
	};
}
