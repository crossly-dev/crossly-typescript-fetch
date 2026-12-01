import { UpdateSpatialEmployeeConfigResponseDataConfig, UpdateSpatialEmployeeConfigResponseDataConfigFromJSON, UpdateSpatialEmployeeConfigResponseDataConfigToJSON } from './UpdateSpatialEmployeeConfigResponseDataConfig.ts';
export interface UpdateSpatialEmployeeConfigResponseData {
	secret?: string | null;
	sceneId: string;
	config: UpdateSpatialEmployeeConfigResponseDataConfig;
}
export function UpdateSpatialEmployeeConfigResponseDataFromJSON(json: any): UpdateSpatialEmployeeConfigResponseData {
	return UpdateSpatialEmployeeConfigResponseDataFromJSONTyped(json, false);
}
export function UpdateSpatialEmployeeConfigResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialEmployeeConfigResponseData {
	if (json == null) return json;
	return {
		'secret': json['secret'] ?? undefined,
		'sceneId': json['sceneId'],
		'config': UpdateSpatialEmployeeConfigResponseDataConfigFromJSON(json['config']),
	};
}
export function UpdateSpatialEmployeeConfigResponseDataToJSON(value?: UpdateSpatialEmployeeConfigResponseData | null): any {
	if (value == null) return value;
	return {
		'secret': value.secret,
		'sceneId': value.sceneId,
		'config': UpdateSpatialEmployeeConfigResponseDataConfigToJSON(value.config),
	};
}
