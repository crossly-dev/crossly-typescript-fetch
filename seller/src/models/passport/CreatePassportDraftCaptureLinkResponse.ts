import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePassportDraftCaptureLinkResponseData,
  CreatePassportDraftCaptureLinkResponseDataFromJSON,
  CreatePassportDraftCaptureLinkResponseDataFromJSONTyped,
  CreatePassportDraftCaptureLinkResponseDataToJSON,
} from './CreatePassportDraftCaptureLinkResponseData.ts';

export interface CreatePassportDraftCaptureLinkResponse {
  data: CreatePassportDraftCaptureLinkResponseData;
}

export function CreatePassportDraftCaptureLinkResponseFromJSON(json: any): CreatePassportDraftCaptureLinkResponse {
  return CreatePassportDraftCaptureLinkResponseFromJSONTyped(json, false);
}

export function CreatePassportDraftCaptureLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportDraftCaptureLinkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreatePassportDraftCaptureLinkResponseDataFromJSON(json['data']),
  };
}

export function CreatePassportDraftCaptureLinkResponseToJSON(value?: CreatePassportDraftCaptureLinkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreatePassportDraftCaptureLinkResponseDataToJSON(value.data),
  };
}

