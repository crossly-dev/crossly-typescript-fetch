import { exists } from '../../runtime.ts';
import { CreateCreatorExperienceKeyResponseN201DataKey, CreateCreatorExperienceKeyResponseN201DataKeyFromJSON, CreateCreatorExperienceKeyResponseN201DataKeyToJSON } from './CreateCreatorExperienceKeyResponseN201DataKey.ts';
export interface CreateCreatorExperienceKeyResponseN201Data {
	key?: CreateCreatorExperienceKeyResponseN201DataKey;
	token?: string;
}
export function CreateCreatorExperienceKeyResponseN201DataFromJSON(json: any): CreateCreatorExperienceKeyResponseN201Data {
	return CreateCreatorExperienceKeyResponseN201DataFromJSONTyped(json, false);
}
export function CreateCreatorExperienceKeyResponseN201DataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyResponseN201Data {
	if (json == null) return json;
	return {
		'key': !exists(json, 'key') ? undefined : CreateCreatorExperienceKeyResponseN201DataKeyFromJSON(json['key']),
		'token': json['token'] ?? undefined,
	};
}
export function CreateCreatorExperienceKeyResponseN201DataToJSON(value?: CreateCreatorExperienceKeyResponseN201Data | null): any {
	if (value == null) return value;
	return {
		'key': CreateCreatorExperienceKeyResponseN201DataKeyToJSON(value.key),
		'token': value.token,
	};
}
