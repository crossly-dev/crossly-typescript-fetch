import { exists, mapValues } from '../../runtime.ts';
import {
  CreateToolboxAssetRequestPayload,
  CreateToolboxAssetRequestPayloadFromJSON,
  CreateToolboxAssetRequestPayloadFromJSONTyped,
  CreateToolboxAssetRequestPayloadToJSON,
} from './CreateToolboxAssetRequestPayload.ts';

export interface CreateToolboxAssetVersionRequest {
  payload: CreateToolboxAssetRequestPayload;
  notes?: string;
}

export function CreateToolboxAssetVersionRequestFromJSON(json: any): CreateToolboxAssetVersionRequest {
  return CreateToolboxAssetVersionRequestFromJSONTyped(json, false);
}

export function CreateToolboxAssetVersionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetVersionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'payload': CreateToolboxAssetRequestPayloadFromJSON(json['payload']),
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
  };
}

export function CreateToolboxAssetVersionRequestToJSON(value?: CreateToolboxAssetVersionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'payload': CreateToolboxAssetRequestPayloadToJSON(value.payload),
    'notes': value.notes,
  };
}

