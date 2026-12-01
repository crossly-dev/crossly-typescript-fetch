import { exists, mapValues } from '../../runtime.ts';
import {
  MainSub,
  MainSubFromJSON,
  MainSubFromJSONTyped,
  MainSubToJSON,
} from '../common/MainSub.ts';

export interface CreateInventoryResponse {
  category?: MainSub | null;
}

export function CreateInventoryResponseFromJSON(json: any): CreateInventoryResponse {
  return CreateInventoryResponseFromJSONTyped(json, false);
}

export function CreateInventoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'category': !exists(json, 'category') ? undefined : MainSubFromJSON(json['category']),
  };
}

export function CreateInventoryResponseToJSON(value?: CreateInventoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'category': MainSubToJSON(value.category),
  };
}

