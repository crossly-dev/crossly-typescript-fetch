import { exists } from '../../runtime.ts';
import { SpatialSceneResponseDataSettingsCamera, SpatialSceneResponseDataSettingsCameraFromJSON, SpatialSceneResponseDataSettingsCameraToJSON } from './SpatialSceneResponseDataSettingsCamera.ts';
export interface SpatialSceneResponseDataSettings {
	groupBy?: Array<string> | null;
	sortBy?: Array<string> | null;
	/** Visual theme key — 'studio' | 'noir' | 'daylight' | 'vitrine'. */
	theme?: string | null;
	camera?: SpatialSceneResponseDataSettingsCamera | null;
	/**
	 * Overlay: 'none' | 'aging' | 'value' | 'status'. See the read service —
	 * this is the switch that turns a display into a decision.
	 */
	overlay?: string | null;
}
export function SpatialSceneResponseDataSettingsFromJSON(json: any): SpatialSceneResponseDataSettings {
	return SpatialSceneResponseDataSettingsFromJSONTyped(json, false);
}
export function SpatialSceneResponseDataSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): SpatialSceneResponseDataSettings {
	if (json == null) return json;
	return {
		'groupBy': json['groupBy'] ?? undefined,
		'sortBy': json['sortBy'] ?? undefined,
		'theme': json['theme'] ?? undefined,
		'camera': !exists(json, 'camera') ? undefined : SpatialSceneResponseDataSettingsCameraFromJSON(json['camera']),
		'overlay': json['overlay'] ?? undefined,
	};
}
export function SpatialSceneResponseDataSettingsToJSON(value?: SpatialSceneResponseDataSettings | null): any {
	if (value == null) return value;
	return {
		'groupBy': value.groupBy,
		'sortBy': value.sortBy,
		'theme': value.theme,
		'camera': SpatialSceneResponseDataSettingsCameraToJSON(value.camera),
		'overlay': value.overlay,
	};
}
