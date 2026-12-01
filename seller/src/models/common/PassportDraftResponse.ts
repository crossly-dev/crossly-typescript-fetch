import { exists, mapValues } from '../../runtime.ts';
import {
  PassportDraftResponseData,
  PassportDraftResponseDataFromJSON,
  PassportDraftResponseDataFromJSONTyped,
  PassportDraftResponseDataToJSON,
} from './PassportDraftResponseData.ts';

export interface PassportDraftResponse {
  data: PassportDraftResponseData;
}

export function PassportDraftResponseFromJSON(json: any): PassportDraftResponse {
  return PassportDraftResponseFromJSONTyped(json, false);
}

export function PassportDraftResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): PassportDraftResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': PassportDraftResponseDataFromJSON(json['data']),
  };
}

export function PassportDraftResponseToJSON(value?: PassportDraftResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': PassportDraftResponseDataToJSON(value.data),
  };
}

