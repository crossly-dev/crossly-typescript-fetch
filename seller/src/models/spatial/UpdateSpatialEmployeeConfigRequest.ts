export interface UpdateSpatialEmployeeConfigRequest {
	sceneId: string;
	enabled: boolean;
	displayName: string;
	brainKind: UpdateSpatialEmployeeConfigRequestBrainKindEnum;
	avatarKey?: string;
	/**
	 * Deliberately `unknown`, exactly as the dashboard route has it.
	 * 
	 * `parseRules` checks every field against the shared trigger/act
	 * vocabulary and refuses anything outside it. A zod mirror here would be
	 * a second definition of that vocabulary, free to drift from the one the
	 * evaluator actually uses.
	 */
	rules?: any | null;
	agentEndpointUrl?: string | null;
	rotateSecret?: boolean;
}
export enum UpdateSpatialEmployeeConfigRequestBrainKindEnum {
	Rules = 'rules',
	Idle = 'idle',
	Agent = 'agent'
}
export function UpdateSpatialEmployeeConfigRequestFromJSON(json: any): UpdateSpatialEmployeeConfigRequest {
	return UpdateSpatialEmployeeConfigRequestFromJSONTyped(json, false);
}
export function UpdateSpatialEmployeeConfigRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialEmployeeConfigRequest {
	if (json == null) return json;
	return {
		'sceneId': json['sceneId'],
		'enabled': json['enabled'],
		'displayName': json['displayName'],
		'brainKind': json['brainKind'],
		'avatarKey': json['avatarKey'] ?? undefined,
		'rules': json['rules'] ?? undefined,
		'agentEndpointUrl': json['agentEndpointUrl'] ?? undefined,
		'rotateSecret': json['rotateSecret'] ?? undefined,
	};
}
export function UpdateSpatialEmployeeConfigRequestToJSON(value?: UpdateSpatialEmployeeConfigRequest | null): any {
	if (value == null) return value;
	return {
		'sceneId': value.sceneId,
		'enabled': value.enabled,
		'displayName': value.displayName,
		'brainKind': value.brainKind,
		'avatarKey': value.avatarKey,
		'rules': value.rules,
		'agentEndpointUrl': value.agentEndpointUrl,
		'rotateSecret': value.rotateSecret,
	};
}
