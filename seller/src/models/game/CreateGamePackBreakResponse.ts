import { CreateGamePackBreakResponseData, CreateGamePackBreakResponseDataFromJSON, CreateGamePackBreakResponseDataToJSON } from './CreateGamePackBreakResponseData.ts';
export interface CreateGamePackBreakResponse {
	data: CreateGamePackBreakResponseData;
}
export function CreateGamePackBreakResponseFromJSON(json: any): CreateGamePackBreakResponse {
	return CreateGamePackBreakResponseFromJSONTyped(json, false);
}
export function CreateGamePackBreakResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGamePackBreakResponse {
	if (json == null) return json;
	return {
		'data': CreateGamePackBreakResponseDataFromJSON(json['data']),
	};
}
export function CreateGamePackBreakResponseToJSON(value?: CreateGamePackBreakResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateGamePackBreakResponseDataToJSON(value.data),
	};
}
