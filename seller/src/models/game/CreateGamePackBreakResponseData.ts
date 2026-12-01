import { CreateGamePackBreakResponseDataPulls, CreateGamePackBreakResponseDataPullsFromJSON, CreateGamePackBreakResponseDataPullsToJSON } from './CreateGamePackBreakResponseDataPulls.ts';
export interface CreateGamePackBreakResponseData {
	id: string;
	pulls: Array<CreateGamePackBreakResponseDataPulls>;
	expiresAt: number;
}
export function CreateGamePackBreakResponseDataFromJSON(json: any): CreateGamePackBreakResponseData {
	return CreateGamePackBreakResponseDataFromJSONTyped(json, false);
}
export function CreateGamePackBreakResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGamePackBreakResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'pulls': ((json['pulls'] as Array<any>).map(CreateGamePackBreakResponseDataPullsFromJSON)),
		'expiresAt': json['expiresAt'],
	};
}
export function CreateGamePackBreakResponseDataToJSON(value?: CreateGamePackBreakResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'pulls': ((value.pulls as Array<any>).map(CreateGamePackBreakResponseDataPullsToJSON)),
		'expiresAt': value.expiresAt,
	};
}
