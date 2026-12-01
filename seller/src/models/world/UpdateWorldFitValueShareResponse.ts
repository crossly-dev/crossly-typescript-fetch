import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldFitValueShareRequest,
  UpdateWorldFitValueShareRequestFromJSON,
  UpdateWorldFitValueShareRequestFromJSONTyped,
  UpdateWorldFitValueShareRequestToJSON,
} from './UpdateWorldFitValueShareRequest.ts';

export interface UpdateWorldFitValueShareResponse {
  data: UpdateWorldFitValueShareRequest;
}

export function UpdateWorldFitValueShareResponseFromJSON(json: any): UpdateWorldFitValueShareResponse {
  return UpdateWorldFitValueShareResponseFromJSONTyped(json, false);
}

export function UpdateWorldFitValueShareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldFitValueShareResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldFitValueShareRequestFromJSON(json['data']),
  };
}

export function UpdateWorldFitValueShareResponseToJSON(value?: UpdateWorldFitValueShareResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldFitValueShareRequestToJSON(value.data),
  };
}

