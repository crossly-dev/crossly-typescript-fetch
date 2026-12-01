import { exists } from '../../runtime.ts';
import { GetSpatialEmployeeConfigResponseDataConfigRules, GetSpatialEmployeeConfigResponseDataConfigRulesFromJSON, GetSpatialEmployeeConfigResponseDataConfigRulesToJSON } from './GetSpatialEmployeeConfigResponseDataConfigRules.ts';
export interface GetSpatialEmployeeConfigResponseDataConfig {
	brainKind: GetSpatialEmployeeConfigResponseDataConfigBrainKindEnum;
	rules: Array<GetSpatialEmployeeConfigResponseDataConfigRules>;
	agentEndpointUrl?: string | null;
	/** Whether a secret exists, which is all a form needs to know. */
	hasAgentSecret: boolean;
	suspendedAt?: string | null;
	suspendedReason?: string | null;
	enabled: boolean;
	avatarKey: string;
	displayName: string;
}
export enum GetSpatialEmployeeConfigResponseDataConfigBrainKindEnum {
	Rules = 'rules',
	Idle = 'idle',
	Agent = 'agent',
	Byok = 'byok'
}
export function GetSpatialEmployeeConfigResponseDataConfigFromJSON(json: any): GetSpatialEmployeeConfigResponseDataConfig {
	return GetSpatialEmployeeConfigResponseDataConfigFromJSONTyped(json, false);
}
export function GetSpatialEmployeeConfigResponseDataConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialEmployeeConfigResponseDataConfig {
	if (json == null) return json;
	return {
		'brainKind': json['brainKind'],
		'rules': ((json['rules'] as Array<any>).map(GetSpatialEmployeeConfigResponseDataConfigRulesFromJSON)),
		'agentEndpointUrl': json['agentEndpointUrl'] ?? undefined,
		'hasAgentSecret': json['hasAgentSecret'],
		'suspendedAt': json['suspendedAt'] ?? undefined,
		'suspendedReason': json['suspendedReason'] ?? undefined,
		'enabled': json['enabled'],
		'avatarKey': json['avatarKey'],
		'displayName': json['displayName'],
	};
}
export function GetSpatialEmployeeConfigResponseDataConfigToJSON(value?: GetSpatialEmployeeConfigResponseDataConfig | null): any {
	if (value == null) return value;
	return {
		'brainKind': value.brainKind,
		'rules': ((value.rules as Array<any>).map(GetSpatialEmployeeConfigResponseDataConfigRulesToJSON)),
		'agentEndpointUrl': value.agentEndpointUrl,
		'hasAgentSecret': value.hasAgentSecret,
		'suspendedAt': value.suspendedAt,
		'suspendedReason': value.suspendedReason,
		'enabled': value.enabled,
		'avatarKey': value.avatarKey,
		'displayName': value.displayName,
	};
}
