import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialEmployeeConfigResponseDataConfigRules,
  GetSpatialEmployeeConfigResponseDataConfigRulesFromJSON,
  GetSpatialEmployeeConfigResponseDataConfigRulesFromJSONTyped,
  GetSpatialEmployeeConfigResponseDataConfigRulesToJSON,
} from './GetSpatialEmployeeConfigResponseDataConfigRules.ts';

export interface GetSpatialEmployeeConfigResponseDataConfig {
  brainKind: GetSpatialEmployeeConfigResponseDataConfigBrainKindEnum;
  rules: Array<GetSpatialEmployeeConfigResponseDataConfigRules>;
  agentEndpointUrl?: string | null;
  /**
   * Whether a secret exists, which is all a form needs to know.
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'brainKind': json['brainKind'],
    'rules': ((json['rules'] as Array<any>).map(GetSpatialEmployeeConfigResponseDataConfigRulesFromJSON)),
    'agentEndpointUrl': !exists(json, 'agentEndpointUrl') ? undefined : json['agentEndpointUrl'],
    'hasAgentSecret': json['hasAgentSecret'],
    'suspendedAt': !exists(json, 'suspendedAt') ? undefined : json['suspendedAt'],
    'suspendedReason': !exists(json, 'suspendedReason') ? undefined : json['suspendedReason'],
    'enabled': json['enabled'],
    'avatarKey': json['avatarKey'],
    'displayName': json['displayName'],
  };
}

export function GetSpatialEmployeeConfigResponseDataConfigToJSON(value?: GetSpatialEmployeeConfigResponseDataConfig | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

