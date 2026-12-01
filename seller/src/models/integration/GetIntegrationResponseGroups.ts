import { exists, mapValues } from '../../runtime.ts';
export interface GetIntegrationResponseGroups {
  kind: GetIntegrationResponseGroupsKindEnum;
  rows: Array<{ [key: string]: any; }>;
}

export enum GetIntegrationResponseGroupsKindEnum {
  Email = 'email',
  Ai = 'ai',
  Crm = 'crm',
  Design = 'design'
}

export function GetIntegrationResponseGroupsFromJSON(json: any): GetIntegrationResponseGroups {
  return GetIntegrationResponseGroupsFromJSONTyped(json, false);
}

export function GetIntegrationResponseGroupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationResponseGroups {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'rows': json['rows'],
  };
}

export function GetIntegrationResponseGroupsToJSON(value?: GetIntegrationResponseGroups | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'rows': value.rows,
  };
}

