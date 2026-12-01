import { GetWorldExperiencePlaceStudioOutputResponseDataLines, GetWorldExperiencePlaceStudioOutputResponseDataLinesFromJSON, GetWorldExperiencePlaceStudioOutputResponseDataLinesToJSON } from './GetWorldExperiencePlaceStudioOutputResponseDataLines.ts';
export interface GetWorldExperiencePlaceStudioOutputResponseData {
	lines: Array<GetWorldExperiencePlaceStudioOutputResponseDataLines>;
	cursor: number;
	more: boolean;
}
export function GetWorldExperiencePlaceStudioOutputResponseDataFromJSON(json: any): GetWorldExperiencePlaceStudioOutputResponseData {
	return GetWorldExperiencePlaceStudioOutputResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceStudioOutputResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioOutputResponseData {
	if (json == null) return json;
	return {
		'lines': ((json['lines'] as Array<any>).map(GetWorldExperiencePlaceStudioOutputResponseDataLinesFromJSON)),
		'cursor': json['cursor'],
		'more': json['more'],
	};
}
export function GetWorldExperiencePlaceStudioOutputResponseDataToJSON(value?: GetWorldExperiencePlaceStudioOutputResponseData | null): any {
	if (value == null) return value;
	return {
		'lines': ((value.lines as Array<any>).map(GetWorldExperiencePlaceStudioOutputResponseDataLinesToJSON)),
		'cursor': value.cursor,
		'more': value.more,
	};
}
