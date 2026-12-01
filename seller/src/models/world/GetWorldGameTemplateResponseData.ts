import { PathBase64, PathBase64FromJSON, PathBase64ToJSON } from '../common/PathBase64.ts';
export interface GetWorldGameTemplateResponseData {
	kind: string;
	files: Array<PathBase64>;
}
export function GetWorldGameTemplateResponseDataFromJSON(json: any): GetWorldGameTemplateResponseData {
	return GetWorldGameTemplateResponseDataFromJSONTyped(json, false);
}
export function GetWorldGameTemplateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameTemplateResponseData {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'files': ((json['files'] as Array<any>).map(PathBase64FromJSON)),
	};
}
export function GetWorldGameTemplateResponseDataToJSON(value?: GetWorldGameTemplateResponseData | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'files': ((value.files as Array<any>).map(PathBase64ToJSON)),
	};
}
