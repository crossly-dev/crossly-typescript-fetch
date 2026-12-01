import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldDmItem,
  GetWorldDmItemFromJSON,
  GetWorldDmItemFromJSONTyped,
  GetWorldDmItemToJSON,
} from './GetWorldDmItem.ts';

export interface CreateWorldDmResponse {
  data: GetWorldDmItem;
}

export function CreateWorldDmResponseFromJSON(json: any): CreateWorldDmResponse {
  return CreateWorldDmResponseFromJSONTyped(json, false);
}

export function CreateWorldDmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDmResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldDmItemFromJSON(json['data']),
  };
}

export function CreateWorldDmResponseToJSON(value?: CreateWorldDmResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldDmItemToJSON(value.data),
  };
}

