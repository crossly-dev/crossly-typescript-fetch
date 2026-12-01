import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAiKeyTestResponse,
  CreateAiKeyTestResponseFromJSON,
  CreateAiKeyTestResponseFromJSONTyped,
  CreateAiKeyTestResponseToJSON,
} from '../ai/CreateAiKeyTestResponse.ts';

export interface CreateConnectionEmailImapTestResponse {
  data: CreateAiKeyTestResponse;
  success: boolean;
}

export function CreateConnectionEmailImapTestResponseFromJSON(json: any): CreateConnectionEmailImapTestResponse {
  return CreateConnectionEmailImapTestResponseFromJSONTyped(json, false);
}

export function CreateConnectionEmailImapTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionEmailImapTestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateAiKeyTestResponseFromJSON(json['data']),
    'success': json['success'],
  };
}

export function CreateConnectionEmailImapTestResponseToJSON(value?: CreateConnectionEmailImapTestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateAiKeyTestResponseToJSON(value.data),
    'success': value.success,
  };
}

