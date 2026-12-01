import { exists, mapValues } from '../../runtime.ts';
export interface CreateGamePackBreakPickRequest {
  index: number;
}

export function CreateGamePackBreakPickRequestFromJSON(json: any): CreateGamePackBreakPickRequest {
  return CreateGamePackBreakPickRequestFromJSONTyped(json, false);
}

export function CreateGamePackBreakPickRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGamePackBreakPickRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': json['index'],
  };
}

export function CreateGamePackBreakPickRequestToJSON(value?: CreateGamePackBreakPickRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': value.index,
  };
}

