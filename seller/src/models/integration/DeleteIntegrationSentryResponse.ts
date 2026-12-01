import { exists, mapValues } from '../../runtime.ts';
export interface DeleteIntegrationSentryResponse {
  success: boolean;
  orgSlug: string;
}

export function DeleteIntegrationSentryResponseFromJSON(json: any): DeleteIntegrationSentryResponse {
  return DeleteIntegrationSentryResponseFromJSONTyped(json, false);
}

export function DeleteIntegrationSentryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteIntegrationSentryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'success': json['success'],
    'orgSlug': json['orgSlug'],
  };
}

export function DeleteIntegrationSentryResponseToJSON(value?: DeleteIntegrationSentryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'success': value.success,
    'orgSlug': value.orgSlug,
  };
}

