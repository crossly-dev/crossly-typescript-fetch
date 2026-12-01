import { exists, mapValues } from '../../runtime.ts';
export interface CreateBrandingEventCheckInRequest {
  qrToken: string;
}

export function CreateBrandingEventCheckInRequestFromJSON(json: any): CreateBrandingEventCheckInRequest {
  return CreateBrandingEventCheckInRequestFromJSONTyped(json, false);
}

export function CreateBrandingEventCheckInRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventCheckInRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'qrToken': json['qrToken'],
  };
}

export function CreateBrandingEventCheckInRequestToJSON(value?: CreateBrandingEventCheckInRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'qrToken': value.qrToken,
  };
}

