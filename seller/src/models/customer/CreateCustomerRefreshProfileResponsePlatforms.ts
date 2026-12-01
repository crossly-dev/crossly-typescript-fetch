import { exists, mapValues } from '../../runtime.ts';
export interface CreateCustomerRefreshProfileResponsePlatforms {
  platform: string;
  queued: boolean;
  reason?: string | null;
}

export function CreateCustomerRefreshProfileResponsePlatformsFromJSON(json: any): CreateCustomerRefreshProfileResponsePlatforms {
  return CreateCustomerRefreshProfileResponsePlatformsFromJSONTyped(json, false);
}

export function CreateCustomerRefreshProfileResponsePlatformsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCustomerRefreshProfileResponsePlatforms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'queued': json['queued'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateCustomerRefreshProfileResponsePlatformsToJSON(value?: CreateCustomerRefreshProfileResponsePlatforms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'queued': value.queued,
    'reason': value.reason,
  };
}

