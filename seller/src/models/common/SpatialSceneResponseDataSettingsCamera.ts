/** Last camera pose, metres + radians. */
export interface SpatialSceneResponseDataSettingsCamera {
	position?: Array<number> | null;
	target?: Array<number> | null;
}
export function SpatialSceneResponseDataSettingsCameraFromJSON(json: any): SpatialSceneResponseDataSettingsCamera {
	return SpatialSceneResponseDataSettingsCameraFromJSONTyped(json, false);
}
export function SpatialSceneResponseDataSettingsCameraFromJSONTyped(json: any, ignoreDiscriminator: boolean): SpatialSceneResponseDataSettingsCamera {
	if (json == null) return json;
	return {
		'position': json['position'] ?? undefined,
		'target': json['target'] ?? undefined,
	};
}
export function SpatialSceneResponseDataSettingsCameraToJSON(value?: SpatialSceneResponseDataSettingsCamera | null): any {
	if (value == null) return value;
	return {
		'position': value.position,
		'target': value.target,
	};
}
