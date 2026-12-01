import { exists, mapValues } from '../../runtime.ts';
import {
  GetShowroomCatalogResponseData,
  GetShowroomCatalogResponseDataFromJSON,
  GetShowroomCatalogResponseDataFromJSONTyped,
  GetShowroomCatalogResponseDataToJSON,
} from './GetShowroomCatalogResponseData.ts';

export interface GetShowroomCatalogResponse {
  data: GetShowroomCatalogResponseData;
}

export function GetShowroomCatalogResponseFromJSON(json: any): GetShowroomCatalogResponse {
  return GetShowroomCatalogResponseFromJSONTyped(json, false);
}

export function GetShowroomCatalogResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomCatalogResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetShowroomCatalogResponseDataFromJSON(json['data']),
  };
}

export function GetShowroomCatalogResponseToJSON(value?: GetShowroomCatalogResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetShowroomCatalogResponseDataToJSON(value.data),
  };
}

