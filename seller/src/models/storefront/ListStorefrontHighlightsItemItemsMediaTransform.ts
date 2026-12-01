export interface ListStorefrontHighlightsItemItemsMediaTransform {
	scale: number;
	x: number;
	y: number;
}
export function ListStorefrontHighlightsItemItemsMediaTransformFromJSON(json: any): ListStorefrontHighlightsItemItemsMediaTransform {
	return ListStorefrontHighlightsItemItemsMediaTransformFromJSONTyped(json, false);
}
export function ListStorefrontHighlightsItemItemsMediaTransformFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontHighlightsItemItemsMediaTransform {
	if (json == null) return json;
	return {
		'scale': json['scale'],
		'x': json['x'],
		'y': json['y'],
	};
}
export function ListStorefrontHighlightsItemItemsMediaTransformToJSON(value?: ListStorefrontHighlightsItemItemsMediaTransform | null): any {
	if (value == null) return value;
	return {
		'scale': value.scale,
		'x': value.x,
		'y': value.y,
	};
}
