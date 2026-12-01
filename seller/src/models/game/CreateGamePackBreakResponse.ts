import { exists, mapValues } from '../../runtime.ts';
import {
  CreateGamePackBreakResponseData,
  CreateGamePackBreakResponseDataFromJSON,
  CreateGamePackBreakResponseDataFromJSONTyped,
  CreateGamePackBreakResponseDataToJSON,
} from './CreateGamePackBreakResponseData.ts';

export interface CreateGamePackBreakResponse {
  data: CreateGamePackBreakResponseData;
}

export function CreateGamePackBreakResponseFromJSON(json: any): CreateGamePackBreakResponse {
  return CreateGamePackBreakResponseFromJSONTyped(json, false);
}

export function CreateGamePackBreakResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGamePackBreakResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateGamePackBreakResponseDataFromJSON(json['data']),
  };
}

export function CreateGamePackBreakResponseToJSON(value?: CreateGamePackBreakResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateGamePackBreakResponseDataToJSON(value.data),
  };
}

