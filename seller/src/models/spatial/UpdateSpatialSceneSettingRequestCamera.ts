export interface UpdateSpatialSceneSettingRequestCamera {
	position?: Array<number>;
	target?: Array<number>;
}
export function UpdateSpatialSceneSettingRequestCameraFromJSON(json: any): UpdateSpatialSceneSettingRequestCamera {
	return UpdateSpatialSceneSettingRequestCameraFromJSONTyped(json, false);
}
export function UpdateSpatialSceneSettingRequestCameraFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneSettingRequestCamera {
	if (json == null) return json;
	return {
		'position': json['position'] ?? undefined,
		'target': json['target'] ?? undefined,
	};
}
export function UpdateSpatialSceneSettingRequestCameraToJSON(value?: UpdateSpatialSceneSettingRequestCamera | null): any {
	if (value == null) return value;
	return {
		'position': value.position,
		'target': value.target,
	};
}
