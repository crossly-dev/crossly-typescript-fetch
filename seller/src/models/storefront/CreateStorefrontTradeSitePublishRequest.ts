import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontTradeSitePublishRequest {
  label?: string | null;
}

export function CreateStorefrontTradeSitePublishRequestFromJSON(json: any): CreateStorefrontTradeSitePublishRequest {
  return CreateStorefrontTradeSitePublishRequestFromJSONTyped(json, false);
}

export function CreateStorefrontTradeSitePublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontTradeSitePublishRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': !exists(json, 'label') ? undefined : json['label'],
  };
}

export function CreateStorefrontTradeSitePublishRequestToJSON(value?: CreateStorefrontTradeSitePublishRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
  };
}

