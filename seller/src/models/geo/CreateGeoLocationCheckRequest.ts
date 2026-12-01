import { exists, mapValues } from '../../runtime.ts';
import {
  CreateGeoLocationCheckRequestAddress,
  CreateGeoLocationCheckRequestAddressFromJSON,
  CreateGeoLocationCheckRequestAddressFromJSONTyped,
  CreateGeoLocationCheckRequestAddressToJSON,
} from './CreateGeoLocationCheckRequestAddress.ts';

export interface CreateGeoLocationCheckRequest {
  address: CreateGeoLocationCheckRequestAddress;
  presetId?: string;
  policy?: { [key: string]: any; };
  consolidateVia?: CreateGeoLocationCheckRequestAddress;
}

export function CreateGeoLocationCheckRequestFromJSON(json: any): CreateGeoLocationCheckRequest {
  return CreateGeoLocationCheckRequestFromJSONTyped(json, false);
}

export function CreateGeoLocationCheckRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGeoLocationCheckRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'address': CreateGeoLocationCheckRequestAddressFromJSON(json['address']),
    'presetId': !exists(json, 'presetId') ? undefined : json['presetId'],
    'policy': !exists(json, 'policy') ? undefined : json['policy'],
    'consolidateVia': !exists(json, 'consolidateVia') ? undefined : CreateGeoLocationCheckRequestAddressFromJSON(json['consolidateVia']),
  };
}

export function CreateGeoLocationCheckRequestToJSON(value?: CreateGeoLocationCheckRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'address': CreateGeoLocationCheckRequestAddressToJSON(value.address),
    'presetId': value.presetId,
    'policy': value.policy,
    'consolidateVia': CreateGeoLocationCheckRequestAddressToJSON(value.consolidateVia),
  };
}

