import { exists, mapValues } from '../../runtime.ts';
/**
 * HttpService (P6-4): domains server scripts call (`example.com`, `*.example.com`); recorded for review at publish.
 */
export interface GetWorldExperiencePlaceDraftResponseDataProjectWorldHttp {
  domains?: Array<string> | null;
}

export function GetWorldExperiencePlaceDraftResponseDataProjectWorldHttpFromJSON(json: any): GetWorldExperiencePlaceDraftResponseDataProjectWorldHttp {
  return GetWorldExperiencePlaceDraftResponseDataProjectWorldHttpFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceDraftResponseDataProjectWorldHttpFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceDraftResponseDataProjectWorldHttp {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'domains': !exists(json, 'domains') ? undefined : json['domains'],
  };
}

export function GetWorldExperiencePlaceDraftResponseDataProjectWorldHttpToJSON(value?: GetWorldExperiencePlaceDraftResponseDataProjectWorldHttp | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'domains': value.domains,
  };
}

