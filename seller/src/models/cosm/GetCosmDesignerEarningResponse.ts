import { exists, mapValues } from '../../runtime.ts';
import {
  GetCosmDesignerEarningResponseData,
  GetCosmDesignerEarningResponseDataFromJSON,
  GetCosmDesignerEarningResponseDataFromJSONTyped,
  GetCosmDesignerEarningResponseDataToJSON,
} from './GetCosmDesignerEarningResponseData.ts';

export interface GetCosmDesignerEarningResponse {
  data: GetCosmDesignerEarningResponseData;
}

export function GetCosmDesignerEarningResponseFromJSON(json: any): GetCosmDesignerEarningResponse {
  return GetCosmDesignerEarningResponseFromJSONTyped(json, false);
}

export function GetCosmDesignerEarningResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmDesignerEarningResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCosmDesignerEarningResponseDataFromJSON(json['data']),
  };
}

export function GetCosmDesignerEarningResponseToJSON(value?: GetCosmDesignerEarningResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCosmDesignerEarningResponseDataToJSON(value.data),
  };
}

