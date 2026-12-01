import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingResponseSkipped {
  platform: string;
  reason: string;
  code?: string | null;
}

export function CreateListingResponseSkippedFromJSON(json: any): CreateListingResponseSkipped {
  return CreateListingResponseSkippedFromJSONTyped(json, false);
}

export function CreateListingResponseSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingResponseSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'reason': json['reason'],
    'code': !exists(json, 'code') ? undefined : json['code'],
  };
}

export function CreateListingResponseSkippedToJSON(value?: CreateListingResponseSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'reason': value.reason,
    'code': value.code,
  };
}

