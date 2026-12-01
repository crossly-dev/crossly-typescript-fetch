import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldGamePackageResponseData,
  DeleteWorldGamePackageResponseDataFromJSON,
  DeleteWorldGamePackageResponseDataFromJSONTyped,
  DeleteWorldGamePackageResponseDataToJSON,
} from './DeleteWorldGamePackageResponseData.ts';

export interface DeleteWorldGamePackageResponse {
  data: DeleteWorldGamePackageResponseData;
}

export function DeleteWorldGamePackageResponseFromJSON(json: any): DeleteWorldGamePackageResponse {
  return DeleteWorldGamePackageResponseFromJSONTyped(json, false);
}

export function DeleteWorldGamePackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldGamePackageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldGamePackageResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldGamePackageResponseToJSON(value?: DeleteWorldGamePackageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldGamePackageResponseDataToJSON(value.data),
  };
}

