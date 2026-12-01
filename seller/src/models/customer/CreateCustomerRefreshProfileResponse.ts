import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCustomerRefreshProfileResponsePlatforms,
  CreateCustomerRefreshProfileResponsePlatformsFromJSON,
  CreateCustomerRefreshProfileResponsePlatformsFromJSONTyped,
  CreateCustomerRefreshProfileResponsePlatformsToJSON,
} from './CreateCustomerRefreshProfileResponsePlatforms.ts';

export interface CreateCustomerRefreshProfileResponse {
  handle: string;
  platforms: Array<CreateCustomerRefreshProfileResponsePlatforms>;
}

export function CreateCustomerRefreshProfileResponseFromJSON(json: any): CreateCustomerRefreshProfileResponse {
  return CreateCustomerRefreshProfileResponseFromJSONTyped(json, false);
}

export function CreateCustomerRefreshProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCustomerRefreshProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': json['handle'],
    'platforms': ((json['platforms'] as Array<any>).map(CreateCustomerRefreshProfileResponsePlatformsFromJSON)),
  };
}

export function CreateCustomerRefreshProfileResponseToJSON(value?: CreateCustomerRefreshProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'platforms': ((value.platforms as Array<any>).map(CreateCustomerRefreshProfileResponsePlatformsToJSON)),
  };
}

