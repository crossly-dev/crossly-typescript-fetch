export interface UpdateBuyerHomeRequestDecor {
	wall?: string | null;
	floor?: string | null;
	mood?: string | null;
}
export function UpdateBuyerHomeRequestDecorFromJSON(json: any): UpdateBuyerHomeRequestDecor {
	return UpdateBuyerHomeRequestDecorFromJSONTyped(json, false);
}
export function UpdateBuyerHomeRequestDecorFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerHomeRequestDecor {
	if (json == null) return json;
	return {
		'wall': json['wall'] ?? undefined,
		'floor': json['floor'] ?? undefined,
		'mood': json['mood'] ?? undefined,
	};
}
export function UpdateBuyerHomeRequestDecorToJSON(value?: UpdateBuyerHomeRequestDecor | null): any {
	if (value == null) return value;
	return {
		'wall': value.wall,
		'floor': value.floor,
		'mood': value.mood,
	};
}
