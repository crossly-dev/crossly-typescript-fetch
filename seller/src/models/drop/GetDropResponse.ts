import { GetDropResponseDrop, GetDropResponseDropFromJSON, GetDropResponseDropToJSON } from './GetDropResponseDrop.ts';
export interface GetDropResponse {
	drop: GetDropResponseDrop;
}
export function GetDropResponseFromJSON(json: any): GetDropResponse {
	return GetDropResponseFromJSONTyped(json, false);
}
export function GetDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDropResponse {
	if (json == null) return json;
	return {
		'drop': GetDropResponseDropFromJSON(json['drop']),
	};
}
export function GetDropResponseToJSON(value?: GetDropResponse | null): any {
	if (value == null) return value;
	return {
		'drop': GetDropResponseDropToJSON(value.drop),
	};
}
