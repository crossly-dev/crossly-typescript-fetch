import { exists, mapValues } from '../../runtime.ts';
import {
  ListConnectionEmailItem,
  ListConnectionEmailItemFromJSON,
  ListConnectionEmailItemFromJSONTyped,
  ListConnectionEmailItemToJSON,
} from './ListConnectionEmailItem.ts';

export interface CreateConnectionEmailImapResponse {
  data: ListConnectionEmailItem;
  success: boolean;
  id: string;
}

export function CreateConnectionEmailImapResponseFromJSON(json: any): CreateConnectionEmailImapResponse {
  return CreateConnectionEmailImapResponseFromJSONTyped(json, false);
}

export function CreateConnectionEmailImapResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionEmailImapResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListConnectionEmailItemFromJSON(json['data']),
    'success': json['success'],
    'id': json['id'],
  };
}

export function CreateConnectionEmailImapResponseToJSON(value?: CreateConnectionEmailImapResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListConnectionEmailItemToJSON(value.data),
    'success': value.success,
    'id': value.id,
  };
}

