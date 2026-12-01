import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldHomePlaceableResponseDataItemsRef,
  GetWorldHomePlaceableResponseDataItemsRefFromJSON,
  GetWorldHomePlaceableResponseDataItemsRefFromJSONTyped,
  GetWorldHomePlaceableResponseDataItemsRefToJSON,
} from './GetWorldHomePlaceableResponseDataItemsRef.ts';

export interface CreateWorldHomeAskRequest {
  ref: GetWorldHomePlaceableResponseDataItemsRef;
}

export function CreateWorldHomeAskRequestFromJSON(json: any): CreateWorldHomeAskRequest {
  return CreateWorldHomeAskRequestFromJSONTyped(json, false);
}

export function CreateWorldHomeAskRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHomeAskRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': GetWorldHomePlaceableResponseDataItemsRefFromJSON(json['ref']),
  };
}

export function CreateWorldHomeAskRequestToJSON(value?: CreateWorldHomeAskRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': GetWorldHomePlaceableResponseDataItemsRefToJSON(value.ref),
  };
}

