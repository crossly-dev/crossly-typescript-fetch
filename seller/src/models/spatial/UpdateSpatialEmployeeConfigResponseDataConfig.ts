import { exists, mapValues } from '../../runtime.ts';
export interface UpdateSpatialEmployeeConfigResponseDataConfig {
  brainKind: UpdateSpatialEmployeeConfigResponseDataConfigBrainKindEnum;
  rules: Array<{ [key: string]: any; }>;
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

export enum UpdateSpatialEmployeeConfigResponseDataConfigBrainKindEnum {
  Rules = 'rules',
  Idle = 'idle',
  Agent = 'agent',
  Byok = 'byok'
}

export function UpdateSpatialEmployeeConfigResponseDataConfigFromJSON(json: any): UpdateSpatialEmployeeConfigResponseDataConfig {
  return UpdateSpatialEmployeeConfigResponseDataConfigFromJSONTyped(json, false);
}

export function UpdateSpatialEmployeeConfigResponseDataConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialEmployeeConfigResponseDataConfig {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'brainKind': json['brainKind'],
    'rules': json['rules'],
    'agentEndpointUrl': !exists(json, 'agentEndpointUrl') ? undefined : json['agentEndpointUrl'],
    'hasAgentSecret': json['hasAgentSecret'],
    'suspendedAt': !exists(json, 'suspendedAt') ? undefined : json['suspendedAt'],
    'suspendedReason': !exists(json, 'suspendedReason') ? undefined : json['suspendedReason'],
    'enabled': json['enabled'],
    'avatarKey': json['avatarKey'],
    'displayName': json['displayName'],
  };
}

export function UpdateSpatialEmployeeConfigResponseDataConfigToJSON(value?: UpdateSpatialEmployeeConfigResponseDataConfig | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'brainKind': value.brainKind,
    'rules': value.rules,
    'agentEndpointUrl': value.agentEndpointUrl,
    'hasAgentSecret': value.hasAgentSecret,
    'suspendedAt': value.suspendedAt,
    'suspendedReason': value.suspendedReason,
    'enabled': value.enabled,
    'avatarKey': value.avatarKey,
    'displayName': value.displayName,
  };
}

