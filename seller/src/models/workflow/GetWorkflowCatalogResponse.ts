import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowCatalogResponseData,
  GetWorkflowCatalogResponseDataFromJSON,
  GetWorkflowCatalogResponseDataFromJSONTyped,
  GetWorkflowCatalogResponseDataToJSON,
} from './GetWorkflowCatalogResponseData.ts';

export interface GetWorkflowCatalogResponse {
  data: GetWorkflowCatalogResponseData;
}

export function GetWorkflowCatalogResponseFromJSON(json: any): GetWorkflowCatalogResponse {
  return GetWorkflowCatalogResponseFromJSONTyped(json, false);
}

export function GetWorkflowCatalogResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowCatalogResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorkflowCatalogResponseDataFromJSON(json['data']),
  };
}

export function GetWorkflowCatalogResponseToJSON(value?: GetWorkflowCatalogResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorkflowCatalogResponseDataToJSON(value.data),
  };
}

