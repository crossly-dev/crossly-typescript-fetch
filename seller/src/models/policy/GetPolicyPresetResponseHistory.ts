import { exists, mapValues } from '../../runtime.ts';
export interface GetPolicyPresetResponseHistory {
  id: string;
  action: GetPolicyPresetResponseHistoryActionEnum;
  revision: number;
  name: string;
  policy: { [key: string]: any; };
  summary?: string | null;
  actorUserId?: string | null;
  at: string;
}

export enum GetPolicyPresetResponseHistoryActionEnum {
  Default = 'default',
  Imported = 'imported',
  Created = 'created',
  Updated = 'updated',
  Renamed = 'renamed',
  Applications = 'applications',
  Duplicated = 'duplicated'
}

export function GetPolicyPresetResponseHistoryFromJSON(json: any): GetPolicyPresetResponseHistory {
  return GetPolicyPresetResponseHistoryFromJSONTyped(json, false);
}

export function GetPolicyPresetResponseHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyPresetResponseHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'action': json['action'],
    'revision': json['revision'],
    'name': json['name'],
    'policy': json['policy'],
    'summary': !exists(json, 'summary') ? undefined : json['summary'],
    'actorUserId': !exists(json, 'actorUserId') ? undefined : json['actorUserId'],
    'at': json['at'],
  };
}

export function GetPolicyPresetResponseHistoryToJSON(value?: GetPolicyPresetResponseHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'action': value.action,
    'revision': value.revision,
    'name': value.name,
    'policy': value.policy,
    'summary': value.summary,
    'actorUserId': value.actorUserId,
    'at': value.at,
  };
}

