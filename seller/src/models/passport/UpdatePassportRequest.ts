import { exists, mapValues } from '../../runtime.ts';
import {
  PassportResponseDataDetails,
  PassportResponseDataDetailsFromJSON,
  PassportResponseDataDetailsFromJSONTyped,
  PassportResponseDataDetailsToJSON,
} from '../common/PassportResponseDataDetails.ts';

export interface UpdatePassportRequest {
  details?: PassportResponseDataDetails;
  photos?: Array<string>;
}

export function UpdatePassportRequestFromJSON(json: any): UpdatePassportRequest {
  return UpdatePassportRequestFromJSONTyped(json, false);
}

export function UpdatePassportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePassportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'details': !exists(json, 'details') ? undefined : PassportResponseDataDetailsFromJSON(json['details']),
    'photos': !exists(json, 'photos') ? undefined : json['photos'],
  };
}

export function UpdatePassportRequestToJSON(value?: UpdatePassportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'details': PassportResponseDataDetailsToJSON(value.details),
    'photos': value.photos,
  };
}

