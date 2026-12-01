import { exists, mapValues } from '../../runtime.ts';
import {
  DeckIdRequest,
  DeckIdRequestFromJSON,
  DeckIdRequestFromJSONTyped,
  DeckIdRequestToJSON,
} from '../common/DeckIdRequest.ts';

export interface CreateTcgStarterResponse {
  data: DeckIdRequest;
}

export function CreateTcgStarterResponseFromJSON(json: any): CreateTcgStarterResponse {
  return CreateTcgStarterResponseFromJSONTyped(json, false);
}

export function CreateTcgStarterResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgStarterResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeckIdRequestFromJSON(json['data']),
  };
}

export function CreateTcgStarterResponseToJSON(value?: CreateTcgStarterResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeckIdRequestToJSON(value.data),
  };
}

