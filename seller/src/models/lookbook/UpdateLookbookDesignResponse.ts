import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceConfigRollbackRequest,
  CreateWorldExperienceConfigRollbackRequestFromJSON,
  CreateWorldExperienceConfigRollbackRequestFromJSONTyped,
  CreateWorldExperienceConfigRollbackRequestToJSON,
} from '../world/CreateWorldExperienceConfigRollbackRequest.ts';

export interface UpdateLookbookDesignResponse {
  data: CreateWorldExperienceConfigRollbackRequest;
}

export function UpdateLookbookDesignResponseFromJSON(json: any): UpdateLookbookDesignResponse {
  return UpdateLookbookDesignResponseFromJSONTyped(json, false);
}

export function UpdateLookbookDesignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLookbookDesignResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceConfigRollbackRequestFromJSON(json['data']),
  };
}

export function UpdateLookbookDesignResponseToJSON(value?: UpdateLookbookDesignResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceConfigRollbackRequestToJSON(value.data),
  };
}

