import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAiKeyResponseKey,
  CreateAiKeyResponseKeyFromJSON,
  CreateAiKeyResponseKeyFromJSONTyped,
  CreateAiKeyResponseKeyToJSON,
} from './CreateAiKeyResponseKey.ts';
import {
  CreateAiKeyResponseTest,
  CreateAiKeyResponseTestFromJSON,
  CreateAiKeyResponseTestFromJSONTyped,
  CreateAiKeyResponseTestToJSON,
} from './CreateAiKeyResponseTest.ts';

export interface CreateAiKeyResponse {
  key?: CreateAiKeyResponseKey | null;
  test?: CreateAiKeyResponseTest | null;
}

export function CreateAiKeyResponseFromJSON(json: any): CreateAiKeyResponse {
  return CreateAiKeyResponseFromJSONTyped(json, false);
}

export function CreateAiKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiKeyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': !exists(json, 'key') ? undefined : CreateAiKeyResponseKeyFromJSON(json['key']),
    'test': !exists(json, 'test') ? undefined : CreateAiKeyResponseTestFromJSON(json['test']),
  };
}

export function CreateAiKeyResponseToJSON(value?: CreateAiKeyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': CreateAiKeyResponseKeyToJSON(value.key),
    'test': CreateAiKeyResponseTestToJSON(value.test),
  };
}

