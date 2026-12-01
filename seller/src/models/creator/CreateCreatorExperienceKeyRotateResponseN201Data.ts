import { exists } from '../../runtime.ts';
import { CreateCreatorExperienceKeyResponseN201DataKey, CreateCreatorExperienceKeyResponseN201DataKeyFromJSON, CreateCreatorExperienceKeyResponseN201DataKeyToJSON } from './CreateCreatorExperienceKeyResponseN201DataKey.ts';
export interface CreateCreatorExperienceKeyRotateResponseN201Data {
	key?: CreateCreatorExperienceKeyResponseN201DataKey;
	token?: string;
	previous?: CreateCreatorExperienceKeyResponseN201DataKey;
}
export function CreateCreatorExperienceKeyRotateResponseN201DataFromJSON(json: any): CreateCreatorExperienceKeyRotateResponseN201Data {
	return CreateCreatorExperienceKeyRotateResponseN201DataFromJSONTyped(json, false);
}
export function CreateCreatorExperienceKeyRotateResponseN201DataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyRotateResponseN201Data {
	if (json == null) return json;
	return {
		'key': !exists(json, 'key') ? undefined : CreateCreatorExperienceKeyResponseN201DataKeyFromJSON(json['key']),
		'token': json['token'] ?? undefined,
		'previous': !exists(json, 'previous') ? undefined : CreateCreatorExperienceKeyResponseN201DataKeyFromJSON(json['previous']),
	};
}
export function CreateCreatorExperienceKeyRotateResponseN201DataToJSON(value?: CreateCreatorExperienceKeyRotateResponseN201Data | null): any {
	if (value == null) return value;
	return {
		'key': CreateCreatorExperienceKeyResponseN201DataKeyToJSON(value.key),
		'token': value.token,
		'previous': CreateCreatorExperienceKeyResponseN201DataKeyToJSON(value.previous),
	};
}
