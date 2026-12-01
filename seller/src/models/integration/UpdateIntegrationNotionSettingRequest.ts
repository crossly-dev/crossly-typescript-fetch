import { exists, mapValues } from '../../runtime.ts';
export interface UpdateIntegrationNotionSettingRequest {
  listings: boolean;
}

export function UpdateIntegrationNotionSettingRequestFromJSON(json: any): UpdateIntegrationNotionSettingRequest {
  return UpdateIntegrationNotionSettingRequestFromJSONTyped(json, false);
}

export function UpdateIntegrationNotionSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationNotionSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listings': json['listings'],
  };
}

export function UpdateIntegrationNotionSettingRequestToJSON(value?: UpdateIntegrationNotionSettingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listings': value.listings,
  };
}

