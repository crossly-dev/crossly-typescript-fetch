import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalPolicyResponseDataReturnArrivalPhotos {
  required: boolean;
  windowHours: number;
}

export function GetRentalPolicyResponseDataReturnArrivalPhotosFromJSON(json: any): GetRentalPolicyResponseDataReturnArrivalPhotos {
  return GetRentalPolicyResponseDataReturnArrivalPhotosFromJSONTyped(json, false);
}

export function GetRentalPolicyResponseDataReturnArrivalPhotosFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalPolicyResponseDataReturnArrivalPhotos {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'required': json['required'],
    'windowHours': json['windowHours'],
  };
}

export function GetRentalPolicyResponseDataReturnArrivalPhotosToJSON(value?: GetRentalPolicyResponseDataReturnArrivalPhotos | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'required': value.required,
    'windowHours': value.windowHours,
  };
}

