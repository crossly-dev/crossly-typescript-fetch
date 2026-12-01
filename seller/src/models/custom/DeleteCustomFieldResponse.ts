import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteCustomFieldResponseData,
  DeleteCustomFieldResponseDataFromJSON,
  DeleteCustomFieldResponseDataFromJSONTyped,
  DeleteCustomFieldResponseDataToJSON,
} from './DeleteCustomFieldResponseData.ts';

export interface DeleteCustomFieldResponse {
  data: DeleteCustomFieldResponseData;
}

export function DeleteCustomFieldResponseFromJSON(json: any): DeleteCustomFieldResponse {
  return DeleteCustomFieldResponseFromJSONTyped(json, false);
}

export function DeleteCustomFieldResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCustomFieldResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteCustomFieldResponseDataFromJSON(json['data']),
  };
}

export function DeleteCustomFieldResponseToJSON(value?: DeleteCustomFieldResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteCustomFieldResponseDataToJSON(value.data),
  };
}

