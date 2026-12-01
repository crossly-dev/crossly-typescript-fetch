import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontConsignmentItemResolveRequest {
  resolution: CreateStorefrontConsignmentItemResolveRequestResolutionEnum;
}

export enum CreateStorefrontConsignmentItemResolveRequestResolutionEnum {
  Returned = 'returned',
  Extended = 'extended',
  BoughtOut = 'bought_out',
  Donated = 'donated',
  Reduced = 'reduced'
}

export function CreateStorefrontConsignmentItemResolveRequestFromJSON(json: any): CreateStorefrontConsignmentItemResolveRequest {
  return CreateStorefrontConsignmentItemResolveRequestFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentItemResolveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentItemResolveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'resolution': json['resolution'],
  };
}

export function CreateStorefrontConsignmentItemResolveRequestToJSON(value?: CreateStorefrontConsignmentItemResolveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'resolution': value.resolution,
  };
}

