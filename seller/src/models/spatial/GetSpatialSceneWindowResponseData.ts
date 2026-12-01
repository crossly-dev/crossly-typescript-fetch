import { GetSpatialSceneWindowResponseDataChoices, GetSpatialSceneWindowResponseDataChoicesFromJSON, GetSpatialSceneWindowResponseDataChoicesToJSON } from './GetSpatialSceneWindowResponseDataChoices.ts';
export interface GetSpatialSceneWindowResponseData {
	picks: Array<string>;
	choices: Array<GetSpatialSceneWindowResponseDataChoices>;
}
export function GetSpatialSceneWindowResponseDataFromJSON(json: any): GetSpatialSceneWindowResponseData {
	return GetSpatialSceneWindowResponseDataFromJSONTyped(json, false);
}
export function GetSpatialSceneWindowResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWindowResponseData {
	if (json == null) return json;
	return {
		'picks': json['picks'],
		'choices': ((json['choices'] as Array<any>).map(GetSpatialSceneWindowResponseDataChoicesFromJSON)),
	};
}
export function GetSpatialSceneWindowResponseDataToJSON(value?: GetSpatialSceneWindowResponseData | null): any {
	if (value == null) return value;
	return {
		'picks': value.picks,
		'choices': ((value.choices as Array<any>).map(GetSpatialSceneWindowResponseDataChoicesToJSON)),
	};
}
