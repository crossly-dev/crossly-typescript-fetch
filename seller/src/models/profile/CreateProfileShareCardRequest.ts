import { exists } from '../../runtime.ts';
import { CreateProfileShareCardRequestRef, CreateProfileShareCardRequestRefFromJSON, CreateProfileShareCardRequestRefToJSON } from './CreateProfileShareCardRequestRef.ts';
export interface CreateProfileShareCardRequest {
	kind: CreateProfileShareCardRequestKindEnum;
	ref?: CreateProfileShareCardRequestRef;
	settings?: { [key: string]: any; };
}
export enum CreateProfileShareCardRequestKindEnum {
	Profile = 'profile',
	Stat = 'stat',
	Milestone = 'milestone'
}
export function CreateProfileShareCardRequestFromJSON(json: any): CreateProfileShareCardRequest {
	return CreateProfileShareCardRequestFromJSONTyped(json, false);
}
export function CreateProfileShareCardRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfileShareCardRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'ref': !exists(json, 'ref') ? undefined : CreateProfileShareCardRequestRefFromJSON(json['ref']),
		'settings': json['settings'] ?? undefined,
	};
}
export function CreateProfileShareCardRequestToJSON(value?: CreateProfileShareCardRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'ref': CreateProfileShareCardRequestRefToJSON(value.ref),
		'settings': value.settings,
	};
}
