import { exists, mapValues } from '../../runtime.ts';
export interface GetIntegrationSupabaseResponseDataProject {
  ref: string;
  name?: string | null;
  region?: string | null;
}

export function GetIntegrationSupabaseResponseDataProjectFromJSON(json: any): GetIntegrationSupabaseResponseDataProject {
  return GetIntegrationSupabaseResponseDataProjectFromJSONTyped(json, false);
}

export function GetIntegrationSupabaseResponseDataProjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSupabaseResponseDataProject {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': json['ref'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'region': !exists(json, 'region') ? undefined : json['region'],
  };
}

export function GetIntegrationSupabaseResponseDataProjectToJSON(value?: GetIntegrationSupabaseResponseDataProject | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': value.ref,
    'name': value.name,
    'region': value.region,
  };
}

