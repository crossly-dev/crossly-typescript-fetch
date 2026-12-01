export interface CreateGroupBuyRequestPlacement {
	storefront?: boolean;
	site?: boolean;
	marketplace?: boolean;
	pinned?: boolean;
}
export function CreateGroupBuyRequestPlacementFromJSON(json: any): CreateGroupBuyRequestPlacement {
	return CreateGroupBuyRequestPlacementFromJSONTyped(json, false);
}
export function CreateGroupBuyRequestPlacementFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyRequestPlacement {
	if (json == null) return json;
	return {
		'storefront': json['storefront'] ?? undefined,
		'site': json['site'] ?? undefined,
		'marketplace': json['marketplace'] ?? undefined,
		'pinned': json['pinned'] ?? undefined,
	};
}
export function CreateGroupBuyRequestPlacementToJSON(value?: CreateGroupBuyRequestPlacement | null): any {
	if (value == null) return value;
	return {
		'storefront': value.storefront,
		'site': value.site,
		'marketplace': value.marketplace,
		'pinned': value.pinned,
	};
}
