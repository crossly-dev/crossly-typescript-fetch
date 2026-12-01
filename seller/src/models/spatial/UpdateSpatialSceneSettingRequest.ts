import { exists } from '../../runtime.ts';
import { UpdateSpatialSceneSettingRequestCamera, UpdateSpatialSceneSettingRequestCameraFromJSON, UpdateSpatialSceneSettingRequestCameraToJSON } from './UpdateSpatialSceneSettingRequestCamera.ts';
export interface UpdateSpatialSceneSettingRequest {
	groupBy?: Array<string>;
	sortBy?: Array<string>;
	theme?: string;
	overlay?: string;
	camera?: UpdateSpatialSceneSettingRequestCamera;
}
export function UpdateSpatialSceneSettingRequestFromJSON(json: any): UpdateSpatialSceneSettingRequest {
	return UpdateSpatialSceneSettingRequestFromJSONTyped(json, false);
}
export function UpdateSpatialSceneSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneSettingRequest {
	if (json == null) return json;
	return {
		'groupBy': json['groupBy'] ?? undefined,
		'sortBy': json['sortBy'] ?? undefined,
		'theme': json['theme'] ?? undefined,
		'overlay': json['overlay'] ?? undefined,
		'camera': !exists(json, 'camera') ? undefined : UpdateSpatialSceneSettingRequestCameraFromJSON(json['camera']),
	};
}
export function UpdateSpatialSceneSettingRequestToJSON(value?: UpdateSpatialSceneSettingRequest | null): any {
	if (value == null) return value;
	return {
		'groupBy': value.groupBy,
		'sortBy': value.sortBy,
		'theme': value.theme,
		'overlay': value.overlay,
		'camera': UpdateSpatialSceneSettingRequestCameraToJSON(value.camera),
	};
}
