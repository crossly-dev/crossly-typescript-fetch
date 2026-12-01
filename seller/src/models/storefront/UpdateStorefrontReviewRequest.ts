import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontReviewRequest {
  hidden?: boolean;
  featured?: boolean;
}

export function UpdateStorefrontReviewRequestFromJSON(json: any): UpdateStorefrontReviewRequest {
  return UpdateStorefrontReviewRequestFromJSONTyped(json, false);
}

export function UpdateStorefrontReviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontReviewRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'hidden': !exists(json, 'hidden') ? undefined : json['hidden'],
    'featured': !exists(json, 'featured') ? undefined : json['featured'],
  };
}

export function UpdateStorefrontReviewRequestToJSON(value?: UpdateStorefrontReviewRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'hidden': value.hidden,
    'featured': value.featured,
  };
}

