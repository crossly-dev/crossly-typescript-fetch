import { PathMessage, PathMessageFromJSON, PathMessageToJSON } from '../common/PathMessage.ts';
export interface UpdateBrandingEventSettingResponseData {
	problems: Array<PathMessage>;
}
export function UpdateBrandingEventSettingResponseDataFromJSON(json: any): UpdateBrandingEventSettingResponseData {
	return UpdateBrandingEventSettingResponseDataFromJSONTyped(json, false);
}
export function UpdateBrandingEventSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingEventSettingResponseData {
	if (json == null) return json;
	return {
		'problems': ((json['problems'] as Array<any>).map(PathMessageFromJSON)),
	};
}
export function UpdateBrandingEventSettingResponseDataToJSON(value?: UpdateBrandingEventSettingResponseData | null): any {
	if (value == null) return value;
	return {
		'problems': ((value.problems as Array<any>).map(PathMessageToJSON)),
	};
}
