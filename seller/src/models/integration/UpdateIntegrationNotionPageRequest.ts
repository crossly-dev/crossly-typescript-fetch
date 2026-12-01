import { exists, mapValues } from '../../runtime.ts';
export interface UpdateIntegrationNotionPageRequest {
  pageId: string;
}

export function UpdateIntegrationNotionPageRequestFromJSON(json: any): UpdateIntegrationNotionPageRequest {
  return UpdateIntegrationNotionPageRequestFromJSONTyped(json, false);
}

export function UpdateIntegrationNotionPageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationNotionPageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pageId': json['pageId'],
  };
}

export function UpdateIntegrationNotionPageRequestToJSON(value?: UpdateIntegrationNotionPageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pageId': value.pageId,
  };
}

