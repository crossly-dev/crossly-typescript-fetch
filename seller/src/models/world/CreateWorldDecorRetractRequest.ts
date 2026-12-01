import { CreateWorldDecorRetractRequestSpace, CreateWorldDecorRetractRequestSpaceFromJSON, CreateWorldDecorRetractRequestSpaceToJSON } from './CreateWorldDecorRetractRequestSpace.ts';
export interface CreateWorldDecorRetractRequest {
	space: CreateWorldDecorRetractRequestSpace;
	key: string;
	value: string;
}
export function CreateWorldDecorRetractRequestFromJSON(json: any): CreateWorldDecorRetractRequest {
	return CreateWorldDecorRetractRequestFromJSONTyped(json, false);
}
export function CreateWorldDecorRetractRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorRetractRequest {
	if (json == null) return json;
	return {
		'space': CreateWorldDecorRetractRequestSpaceFromJSON(json['space']),
		'key': json['key'],
		'value': json['value'],
	};
}
export function CreateWorldDecorRetractRequestToJSON(value?: CreateWorldDecorRetractRequest | null): any {
	if (value == null) return value;
	return {
		'space': CreateWorldDecorRetractRequestSpaceToJSON(value.space),
		'key': value.key,
		'value': value.value,
	};
}
