import { exists, mapValues } from '../../runtime.ts';
import {
  CreateGamePackBreakPickResponseData,
  CreateGamePackBreakPickResponseDataFromJSON,
  CreateGamePackBreakPickResponseDataFromJSONTyped,
  CreateGamePackBreakPickResponseDataToJSON,
} from './CreateGamePackBreakPickResponseData.ts';

export interface CreateGamePackBreakPickResponse {
  data: CreateGamePackBreakPickResponseData;
}

export function CreateGamePackBreakPickResponseFromJSON(json: any): CreateGamePackBreakPickResponse {
  return CreateGamePackBreakPickResponseFromJSONTyped(json, false);
}

export function CreateGamePackBreakPickResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGamePackBreakPickResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateGamePackBreakPickResponseDataFromJSON(json['data']),
  };
}

export function CreateGamePackBreakPickResponseToJSON(value?: CreateGamePackBreakPickResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateGamePackBreakPickResponseDataToJSON(value.data),
  };
}

