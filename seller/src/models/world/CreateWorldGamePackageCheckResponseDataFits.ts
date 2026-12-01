import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGamePackageCheckResponseDataFits {
  desktop: boolean;
  phone: boolean;
}

export function CreateWorldGamePackageCheckResponseDataFitsFromJSON(json: any): CreateWorldGamePackageCheckResponseDataFits {
  return CreateWorldGamePackageCheckResponseDataFitsFromJSONTyped(json, false);
}

export function CreateWorldGamePackageCheckResponseDataFitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageCheckResponseDataFits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'desktop': json['desktop'],
    'phone': json['phone'],
  };
}

export function CreateWorldGamePackageCheckResponseDataFitsToJSON(value?: CreateWorldGamePackageCheckResponseDataFits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'desktop': value.desktop,
    'phone': value.phone,
  };
}

