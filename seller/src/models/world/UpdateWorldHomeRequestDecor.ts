export interface UpdateWorldHomeRequestDecor {
	wall?: string | null;
	floor?: string | null;
	mood?: string | null;
}
export function UpdateWorldHomeRequestDecorFromJSON(json: any): UpdateWorldHomeRequestDecor {
	return UpdateWorldHomeRequestDecorFromJSONTyped(json, false);
}
export function UpdateWorldHomeRequestDecorFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldHomeRequestDecor {
	if (json == null) return json;
	return {
		'wall': json['wall'] ?? undefined,
		'floor': json['floor'] ?? undefined,
		'mood': json['mood'] ?? undefined,
	};
}
export function UpdateWorldHomeRequestDecorToJSON(value?: UpdateWorldHomeRequestDecor | null): any {
	if (value == null) return value;
	return {
		'wall': value.wall,
		'floor': value.floor,
		'mood': value.mood,
	};
}
