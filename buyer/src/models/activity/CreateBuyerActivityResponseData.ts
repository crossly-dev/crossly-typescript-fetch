import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerActivityResponseDataMatch,
  CreateBuyerActivityResponseDataMatchFromJSON,
  CreateBuyerActivityResponseDataMatchFromJSONTyped,
  CreateBuyerActivityResponseDataMatchToJSON,
} from './CreateBuyerActivityResponseDataMatch.ts';

export interface CreateBuyerActivityResponseData {
  observationId?: string | null;
  match?: CreateBuyerActivityResponseDataMatch | null;
}

export function CreateBuyerActivityResponseDataFromJSON(json: any): CreateBuyerActivityResponseData {
  return CreateBuyerActivityResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerActivityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerActivityResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'observationId': !exists(json, 'observationId') ? undefined : json['observationId'],
    'match': !exists(json, 'match') ? undefined : CreateBuyerActivityResponseDataMatchFromJSON(json['match']),
  };
}

export function CreateBuyerActivityResponseDataToJSON(value?: CreateBuyerActivityResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'observationId': value.observationId,
    'match': CreateBuyerActivityResponseDataMatchToJSON(value.match),
  };
}

