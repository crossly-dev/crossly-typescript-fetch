import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontRequest {
  name: string;
  slug?: string;
  currency?: string;
}

export function CreateStorefrontRequestFromJSON(json: any): CreateStorefrontRequest {
  return CreateStorefrontRequestFromJSONTyped(json, false);
}

export function CreateStorefrontRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
  };
}

export function CreateStorefrontRequestToJSON(value?: CreateStorefrontRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'slug': value.slug,
    'currency': value.currency,
  };
}

