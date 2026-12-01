import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldCapabilityCatalogueResponseData,
  GetWorldCapabilityCatalogueResponseDataFromJSON,
  GetWorldCapabilityCatalogueResponseDataFromJSONTyped,
  GetWorldCapabilityCatalogueResponseDataToJSON,
} from './GetWorldCapabilityCatalogueResponseData.ts';

export interface GetWorldCapabilityCatalogueResponse {
  data: GetWorldCapabilityCatalogueResponseData;
}

export function GetWorldCapabilityCatalogueResponseFromJSON(json: any): GetWorldCapabilityCatalogueResponse {
  return GetWorldCapabilityCatalogueResponseFromJSONTyped(json, false);
}

export function GetWorldCapabilityCatalogueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityCatalogueResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldCapabilityCatalogueResponseDataFromJSON(json['data']),
  };
}

export function GetWorldCapabilityCatalogueResponseToJSON(value?: GetWorldCapabilityCatalogueResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldCapabilityCatalogueResponseDataToJSON(value.data),
  };
}

