import { exists, mapValues } from '../../runtime.ts';
import {
  PathBase64,
  PathBase64FromJSON,
  PathBase64FromJSONTyped,
  PathBase64ToJSON,
} from '../common/PathBase64.ts';

export interface CreateTcgCreatorGameRequest {
  files: Array<PathBase64>;
}

export function CreateTcgCreatorGameRequestFromJSON(json: any): CreateTcgCreatorGameRequest {
  return CreateTcgCreatorGameRequestFromJSONTyped(json, false);
}

export function CreateTcgCreatorGameRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGameRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'files': ((json['files'] as Array<any>).map(PathBase64FromJSON)),
  };
}

export function CreateTcgCreatorGameRequestToJSON(value?: CreateTcgCreatorGameRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'files': ((value.files as Array<any>).map(PathBase64ToJSON)),
  };
}

