import { exists, mapValues } from '../../runtime.ts';
import {
  GetCosmDesignerCopyStateResponseData,
  GetCosmDesignerCopyStateResponseDataFromJSON,
  GetCosmDesignerCopyStateResponseDataFromJSONTyped,
  GetCosmDesignerCopyStateResponseDataToJSON,
} from './GetCosmDesignerCopyStateResponseData.ts';

export interface GetCosmDesignerCopyStateResponse {
  data: GetCosmDesignerCopyStateResponseData;
}

export function GetCosmDesignerCopyStateResponseFromJSON(json: any): GetCosmDesignerCopyStateResponse {
  return GetCosmDesignerCopyStateResponseFromJSONTyped(json, false);
}

export function GetCosmDesignerCopyStateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmDesignerCopyStateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCosmDesignerCopyStateResponseDataFromJSON(json['data']),
  };
}

export function GetCosmDesignerCopyStateResponseToJSON(value?: GetCosmDesignerCopyStateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCosmDesignerCopyStateResponseDataToJSON(value.data),
  };
}

