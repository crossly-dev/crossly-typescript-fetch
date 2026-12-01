import { exists, mapValues } from '../../runtime.ts';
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sceneId': json['sceneId'],
    'enabled': json['enabled'],
    'displayName': json['displayName'],
    'brainKind': json['brainKind'],
    'avatarKey': !exists(json, 'avatarKey') ? undefined : json['avatarKey'],
    'rules': !exists(json, 'rules') ? undefined : json['rules'],
    'agentEndpointUrl': !exists(json, 'agentEndpointUrl') ? undefined : json['agentEndpointUrl'],
    'rotateSecret': !exists(json, 'rotateSecret') ? undefined : json['rotateSecret'],
  };
}

export function UpdateSpatialEmployeeConfigRequestToJSON(value?: UpdateSpatialEmployeeConfigRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

