export interface GetBreakResponseDataDraw {
	entry: number;
	position: number;
}
export function GetBreakResponseDataDrawFromJSON(json: any): GetBreakResponseDataDraw {
	return GetBreakResponseDataDrawFromJSONTyped(json, false);
}
export function GetBreakResponseDataDrawFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBreakResponseDataDraw {
	if (json == null) return json;
	return {
		'entry': json['entry'],
		'position': json['position'],
	};
}
export function GetBreakResponseDataDrawToJSON(value?: GetBreakResponseDataDraw | null): any {
	if (value == null) return value;
	return {
		'entry': value.entry,
		'position': value.position,
	};
}
