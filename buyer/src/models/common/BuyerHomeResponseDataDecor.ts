/** Wallpaper, flooring and theme decor (shared home-decor.ts); empty = the free look. */
export interface BuyerHomeResponseDataDecor {
	wall?: string | null;
	floor?: string | null;
	/** A home_theme value; `default` = the home's own free lighting choice. */
	mood?: string | null;
	/** A home_view value (home-views.ts): what is across the way from the window. */
	view?: string | null;
}
export function BuyerHomeResponseDataDecorFromJSON(json: any): BuyerHomeResponseDataDecor {
	return BuyerHomeResponseDataDecorFromJSONTyped(json, false);
}
export function BuyerHomeResponseDataDecorFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataDecor {
	if (json == null) return json;
	return {
		'wall': json['wall'] ?? undefined,
		'floor': json['floor'] ?? undefined,
		'mood': json['mood'] ?? undefined,
		'view': json['view'] ?? undefined,
	};
}
export function BuyerHomeResponseDataDecorToJSON(value?: BuyerHomeResponseDataDecor | null): any {
	if (value == null) return value;
	return {
		'wall': value.wall,
		'floor': value.floor,
		'mood': value.mood,
		'view': value.view,
	};
}
