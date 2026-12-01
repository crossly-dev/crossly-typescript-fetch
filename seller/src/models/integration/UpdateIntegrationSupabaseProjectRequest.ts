import { exists, mapValues } from '../../runtime.ts';
export interface UpdateIntegrationSupabaseProjectRequest {
  ref: string;
}

export function UpdateIntegrationSupabaseProjectRequestFromJSON(json: any): UpdateIntegrationSupabaseProjectRequest {
  return UpdateIntegrationSupabaseProjectRequestFromJSONTyped(json, false);
}

export function UpdateIntegrationSupabaseProjectRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationSupabaseProjectRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': json['ref'],
  };
}

export function UpdateIntegrationSupabaseProjectRequestToJSON(value?: UpdateIntegrationSupabaseProjectRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': value.ref,
  };
}

