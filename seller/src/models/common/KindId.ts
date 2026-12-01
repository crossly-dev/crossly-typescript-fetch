import { exists, mapValues } from '../../runtime.ts';
export interface KindId {
  kind: KindIdKindEnum;
  id?: string | null;
}

export enum KindIdKindEnum {
  User = 'user',
  Api = 'api',
  System = 'system',
  Workflow = 'workflow',
  Mcp = 'mcp',
  Ai = 'ai',
  Member = 'member'
}

export function KindIdFromJSON(json: any): KindId {
  return KindIdFromJSONTyped(json, false);
}

export function KindIdFromJSONTyped(json: any, ignoreDiscriminator: boolean): KindId {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': !exists(json, 'id') ? undefined : json['id'],
  };
}

export function KindIdToJSON(value?: KindId | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
  };
}

