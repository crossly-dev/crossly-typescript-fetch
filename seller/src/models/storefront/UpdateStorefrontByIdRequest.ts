import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontByIdRequest {
  name: string;
}

export function UpdateStorefrontByIdRequestFromJSON(json: any): UpdateStorefrontByIdRequest {
  return UpdateStorefrontByIdRequestFromJSONTyped(json, false);
}

export function UpdateStorefrontByIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontByIdRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
  };
}

export function UpdateStorefrontByIdRequestToJSON(value?: UpdateStorefrontByIdRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
  };
}

