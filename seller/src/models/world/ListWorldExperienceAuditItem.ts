import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceAuditItem {
  id: string;
  actor: string;
  action: string;
  detail: { [key: string]: any; };
  at: string;
}

export function ListWorldExperienceAuditItemFromJSON(json: any): ListWorldExperienceAuditItem {
  return ListWorldExperienceAuditItemFromJSONTyped(json, false);
}

export function ListWorldExperienceAuditItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceAuditItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'actor': json['actor'],
    'action': json['action'],
    'detail': json['detail'],
    'at': json['at'],
  };
}

export function ListWorldExperienceAuditItemToJSON(value?: ListWorldExperienceAuditItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'actor': value.actor,
    'action': value.action,
    'detail': value.detail,
    'at': value.at,
  };
}

