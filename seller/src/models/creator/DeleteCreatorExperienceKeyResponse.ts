import { exists } from '../../runtime.ts';
import { CreateCreatorExperienceKeyResponseN201DataKey, CreateCreatorExperienceKeyResponseN201DataKeyFromJSON, CreateCreatorExperienceKeyResponseN201DataKeyToJSON } from './CreateCreatorExperienceKeyResponseN201DataKey.ts';
export interface DeleteCreatorExperienceKeyResponse {
	data?: CreateCreatorExperienceKeyResponseN201DataKey;
}
export function DeleteCreatorExperienceKeyResponseFromJSON(json: any): DeleteCreatorExperienceKeyResponse {
	return DeleteCreatorExperienceKeyResponseFromJSONTyped(json, false);
}
export function DeleteCreatorExperienceKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCreatorExperienceKeyResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : CreateCreatorExperienceKeyResponseN201DataKeyFromJSON(json['data']),
	};
}
export function DeleteCreatorExperienceKeyResponseToJSON(value?: DeleteCreatorExperienceKeyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCreatorExperienceKeyResponseN201DataKeyToJSON(value.data),
	};
}
