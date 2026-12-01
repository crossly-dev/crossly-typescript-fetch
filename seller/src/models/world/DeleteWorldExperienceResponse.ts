import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldExperienceResponseData,
  DeleteWorldExperienceResponseDataFromJSON,
  DeleteWorldExperienceResponseDataFromJSONTyped,
  DeleteWorldExperienceResponseDataToJSON,
} from './DeleteWorldExperienceResponseData.ts';

export interface DeleteWorldExperienceResponse {
  data: DeleteWorldExperienceResponseData;
}

export function DeleteWorldExperienceResponseFromJSON(json: any): DeleteWorldExperienceResponse {
  return DeleteWorldExperienceResponseFromJSONTyped(json, false);
}

export function DeleteWorldExperienceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldExperienceResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldExperienceResponseToJSON(value?: DeleteWorldExperienceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldExperienceResponseDataToJSON(value.data),
  };
}

