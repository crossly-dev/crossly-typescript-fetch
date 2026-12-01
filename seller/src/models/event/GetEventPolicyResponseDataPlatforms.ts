import { exists, mapValues } from '../../runtime.ts';
export interface GetEventPolicyResponseDataPlatforms {
  id: string;
  name: string;
  kind: GetEventPolicyResponseDataPlatformsKindEnum;
  canImportSingle: boolean;
}

export enum GetEventPolicyResponseDataPlatformsKindEnum {
  Api = 'api',
  Cookie = 'cookie',
  Crossly = 'crossly'
}

export function GetEventPolicyResponseDataPlatformsFromJSON(json: any): GetEventPolicyResponseDataPlatforms {
  return GetEventPolicyResponseDataPlatformsFromJSONTyped(json, false);
}

export function GetEventPolicyResponseDataPlatformsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEventPolicyResponseDataPlatforms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'kind': json['kind'],
    'canImportSingle': json['canImportSingle'],
  };
}

export function GetEventPolicyResponseDataPlatformsToJSON(value?: GetEventPolicyResponseDataPlatforms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'kind': value.kind,
    'canImportSingle': value.canImportSingle,
  };
}

