export interface CreateWorldExperienceServerShutdownRequest {
	mode?: CreateWorldExperienceServerShutdownRequestModeEnum;
	scope?: CreateWorldExperienceServerShutdownRequestScopeEnum;
	placeId?: string;
	deadlineS?: number;
	reason?: string;
}
export enum CreateWorldExperienceServerShutdownRequestModeEnum {
	Soft = 'soft',
	Hard = 'hard'
}/**
*/
export enum CreateWorldExperienceServerShutdownRequestScopeEnum {
	All = 'all',
	Outdated = 'outdated'
}
export function CreateWorldExperienceServerShutdownRequestFromJSON(json: any): CreateWorldExperienceServerShutdownRequest {
	return CreateWorldExperienceServerShutdownRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceServerShutdownRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceServerShutdownRequest {
	if (json == null) return json;
	return {
		'mode': json['mode'] ?? undefined,
		'scope': json['scope'] ?? undefined,
		'placeId': json['placeId'] ?? undefined,
		'deadlineS': json['deadlineS'] ?? undefined,
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateWorldExperienceServerShutdownRequestToJSON(value?: CreateWorldExperienceServerShutdownRequest | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'scope': value.scope,
		'placeId': value.placeId,
		'deadlineS': value.deadlineS,
		'reason': value.reason,
	};
}
