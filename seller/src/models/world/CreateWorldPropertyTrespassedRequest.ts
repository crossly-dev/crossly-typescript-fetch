export interface CreateWorldPropertyTrespassedRequest {
	scope: CreateWorldPropertyTrespassedRequestScopeEnum;
	userId?: string | null;
	handle?: string | null;
	showroomId?: string | null;
	reason?: string | null;
}
export enum CreateWorldPropertyTrespassedRequestScopeEnum {
	Owner = 'owner',
	Place = 'place'
}
export function CreateWorldPropertyTrespassedRequestFromJSON(json: any): CreateWorldPropertyTrespassedRequest {
	return CreateWorldPropertyTrespassedRequestFromJSONTyped(json, false);
}
export function CreateWorldPropertyTrespassedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPropertyTrespassedRequest {
	if (json == null) return json;
	return {
		'scope': json['scope'],
		'userId': json['userId'] ?? undefined,
		'handle': json['handle'] ?? undefined,
		'showroomId': json['showroomId'] ?? undefined,
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateWorldPropertyTrespassedRequestToJSON(value?: CreateWorldPropertyTrespassedRequest | null): any {
	if (value == null) return value;
	return {
		'scope': value.scope,
		'userId': value.userId,
		'handle': value.handle,
		'showroomId': value.showroomId,
		'reason': value.reason,
	};
}
