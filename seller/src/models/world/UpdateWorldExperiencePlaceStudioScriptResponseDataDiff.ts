export interface UpdateWorldExperiencePlaceStudioScriptResponseDataDiff {
	op: UpdateWorldExperiencePlaceStudioScriptResponseDataDiffOpEnum;
	text: string;
}
export enum UpdateWorldExperiencePlaceStudioScriptResponseDataDiffOpEnum {
	minus = '-',
	space = ' ',
	plus = '+'
}
export function UpdateWorldExperiencePlaceStudioScriptResponseDataDiffFromJSON(json: any): UpdateWorldExperiencePlaceStudioScriptResponseDataDiff {
	return UpdateWorldExperiencePlaceStudioScriptResponseDataDiffFromJSONTyped(json, false);
}
export function UpdateWorldExperiencePlaceStudioScriptResponseDataDiffFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlaceStudioScriptResponseDataDiff {
	if (json == null) return json;
	return {
		'op': json['op'],
		'text': json['text'],
	};
}
export function UpdateWorldExperiencePlaceStudioScriptResponseDataDiffToJSON(value?: UpdateWorldExperiencePlaceStudioScriptResponseDataDiff | null): any {
	if (value == null) return value;
	return {
		'op': value.op,
		'text': value.text,
	};
}
