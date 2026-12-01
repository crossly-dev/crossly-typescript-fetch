import { exists, mapValues } from '../../runtime.ts';
import {
  GetCosmDesignerTermResponseData,
  GetCosmDesignerTermResponseDataFromJSON,
  GetCosmDesignerTermResponseDataFromJSONTyped,
  GetCosmDesignerTermResponseDataToJSON,
} from './GetCosmDesignerTermResponseData.ts';

export interface GetCosmDesignerTermResponse {
  data: GetCosmDesignerTermResponseData;
}

export function GetCosmDesignerTermResponseFromJSON(json: any): GetCosmDesignerTermResponse {
  return GetCosmDesignerTermResponseFromJSONTyped(json, false);
}

export function GetCosmDesignerTermResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmDesignerTermResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCosmDesignerTermResponseDataFromJSON(json['data']),
  };
}

export function GetCosmDesignerTermResponseToJSON(value?: GetCosmDesignerTermResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCosmDesignerTermResponseDataToJSON(value.data),
  };
}

