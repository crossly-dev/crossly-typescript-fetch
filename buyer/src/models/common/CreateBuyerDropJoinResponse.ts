import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerDropJoinResponseMe,
  CreateBuyerDropJoinResponseMeFromJSON,
  CreateBuyerDropJoinResponseMeFromJSONTyped,
  CreateBuyerDropJoinResponseMeToJSON,
} from './CreateBuyerDropJoinResponseMe.ts';

export interface CreateBuyerDropJoinResponse {
  me: CreateBuyerDropJoinResponseMe;
  entryId: string;
  joined: boolean;
}

export function CreateBuyerDropJoinResponseFromJSON(json: any): CreateBuyerDropJoinResponse {
  return CreateBuyerDropJoinResponseFromJSONTyped(json, false);
}

export function CreateBuyerDropJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerDropJoinResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'me': CreateBuyerDropJoinResponseMeFromJSON(json['me']),
    'entryId': json['entryId'],
    'joined': json['joined'],
  };
}

export function CreateBuyerDropJoinResponseToJSON(value?: CreateBuyerDropJoinResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'me': CreateBuyerDropJoinResponseMeToJSON(value.me),
    'entryId': value.entryId,
    'joined': value.joined,
  };
}

