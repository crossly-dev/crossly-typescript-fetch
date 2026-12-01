export interface WH {
	w: number;
	h: number;
}
export function WHFromJSON(json: any): WH {
	return WHFromJSONTyped(json, false);
}
export function WHFromJSONTyped(json: any, ignoreDiscriminator: boolean): WH {
	if (json == null) return json;
	return {
		'w': json['w'],
		'h': json['h'],
	};
}
export function WHToJSON(value?: WH | null): any {
	if (value == null) return value;
	return {
		'w': value.w,
		'h': value.h,
	};
}
