export interface CreateGamePackBreakPickRequest {
	index: number;
}
export function CreateGamePackBreakPickRequestFromJSON(json: any): CreateGamePackBreakPickRequest {
	return CreateGamePackBreakPickRequestFromJSONTyped(json, false);
}
export function CreateGamePackBreakPickRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGamePackBreakPickRequest {
	if (json == null) return json;
	return {
		'index': json['index'],
	};
}
export function CreateGamePackBreakPickRequestToJSON(value?: CreateGamePackBreakPickRequest | null): any {
	if (value == null) return value;
	return {
		'index': value.index,
	};
}
