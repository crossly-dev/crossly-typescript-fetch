import { ListCreatorExperienceKeysItem, ListCreatorExperienceKeysItemFromJSON, ListCreatorExperienceKeysItemToJSON } from './ListCreatorExperienceKeysItem.ts';
export interface CreateCreatorExperienceKeyRotateResponseData {
	key: ListCreatorExperienceKeysItem;
	token: string;
	previous: ListCreatorExperienceKeysItem;
}
export function CreateCreatorExperienceKeyRotateResponseDataFromJSON(json: any): CreateCreatorExperienceKeyRotateResponseData {
	return CreateCreatorExperienceKeyRotateResponseDataFromJSONTyped(json, false);
}
export function CreateCreatorExperienceKeyRotateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorExperienceKeyRotateResponseData {
	if (json == null) return json;
	return {
		'key': ListCreatorExperienceKeysItemFromJSON(json['key']),
		'token': json['token'],
		'previous': ListCreatorExperienceKeysItemFromJSON(json['previous']),
	};
}
export function CreateCreatorExperienceKeyRotateResponseDataToJSON(value?: CreateCreatorExperienceKeyRotateResponseData | null): any {
	if (value == null) return value;
	return {
		'key': ListCreatorExperienceKeysItemToJSON(value.key),
		'token': value.token,
		'previous': ListCreatorExperienceKeysItemToJSON(value.previous),
	};
}
