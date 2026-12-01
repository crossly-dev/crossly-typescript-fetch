import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialInviteAcceptResponseData,
  CreateSpatialInviteAcceptResponseDataFromJSON,
  CreateSpatialInviteAcceptResponseDataFromJSONTyped,
  CreateSpatialInviteAcceptResponseDataToJSON,
} from './CreateSpatialInviteAcceptResponseData.ts';

export interface CreateSpatialInviteAcceptResponse {
  data: CreateSpatialInviteAcceptResponseData;
}

export function CreateSpatialInviteAcceptResponseFromJSON(json: any): CreateSpatialInviteAcceptResponse {
  return CreateSpatialInviteAcceptResponseFromJSONTyped(json, false);
}

export function CreateSpatialInviteAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialInviteAcceptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateSpatialInviteAcceptResponseDataFromJSON(json['data']),
  };
}

export function CreateSpatialInviteAcceptResponseToJSON(value?: CreateSpatialInviteAcceptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateSpatialInviteAcceptResponseDataToJSON(value.data),
  };
}

