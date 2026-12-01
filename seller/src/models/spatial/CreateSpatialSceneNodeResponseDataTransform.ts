export interface CreateSpatialSceneNodeResponseDataTransform {
	position?: Array<number> | null;
	rotation?: Array<number> | null;
	/**
	 * Uniform scale. Escape hatch for scenery only — stock is never rescaled,
	 * because a mis-scaled item is a lie about how much room it takes.
	 */
	scale?: number | null;
}
export function CreateSpatialSceneNodeResponseDataTransformFromJSON(json: any): CreateSpatialSceneNodeResponseDataTransform {
	return CreateSpatialSceneNodeResponseDataTransformFromJSONTyped(json, false);
}
export function CreateSpatialSceneNodeResponseDataTransformFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneNodeResponseDataTransform {
	if (json == null) return json;
	return {
		'position': json['position'] ?? undefined,
		'rotation': json['rotation'] ?? undefined,
		'scale': json['scale'] ?? undefined,
	};
}
export function CreateSpatialSceneNodeResponseDataTransformToJSON(value?: CreateSpatialSceneNodeResponseDataTransform | null): any {
	if (value == null) return value;
	return {
		'position': value.position,
		'rotation': value.rotation,
		'scale': value.scale,
	};
}
