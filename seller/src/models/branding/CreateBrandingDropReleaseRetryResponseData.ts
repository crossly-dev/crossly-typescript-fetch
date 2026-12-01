import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingDropResponseDataDrop,
  CreateBrandingDropResponseDataDropFromJSON,
  CreateBrandingDropResponseDataDropFromJSONTyped,
  CreateBrandingDropResponseDataDropToJSON,
} from './CreateBrandingDropResponseDataDrop.ts';

export interface CreateBrandingDropReleaseRetryResponseData {
  sent: number;
  drop: CreateBrandingDropResponseDataDrop;
}

export function CreateBrandingDropReleaseRetryResponseDataFromJSON(json: any): CreateBrandingDropReleaseRetryResponseData {
  return CreateBrandingDropReleaseRetryResponseDataFromJSONTyped(json, false);
}

export function CreateBrandingDropReleaseRetryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropReleaseRetryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sent': json['sent'],
    'drop': CreateBrandingDropResponseDataDropFromJSON(json['drop']),
  };
}

export function CreateBrandingDropReleaseRetryResponseDataToJSON(value?: CreateBrandingDropReleaseRetryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sent': value.sent,
    'drop': CreateBrandingDropResponseDataDropToJSON(value.drop),
  };
}

