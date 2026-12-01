import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldExperienceBanResponseData,
  DeleteWorldExperienceBanResponseDataFromJSON,
  DeleteWorldExperienceBanResponseDataFromJSONTyped,
  DeleteWorldExperienceBanResponseDataToJSON,
} from './DeleteWorldExperienceBanResponseData.ts';

export interface DeleteWorldExperienceBanResponse {
  data: DeleteWorldExperienceBanResponseData;
}

export function DeleteWorldExperienceBanResponseFromJSON(json: any): DeleteWorldExperienceBanResponse {
  return DeleteWorldExperienceBanResponseFromJSONTyped(json, false);
}

export function DeleteWorldExperienceBanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceBanResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldExperienceBanResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldExperienceBanResponseToJSON(value?: DeleteWorldExperienceBanResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldExperienceBanResponseDataToJSON(value.data),
  };
}

