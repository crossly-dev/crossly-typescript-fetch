import { exists, mapValues } from '../../runtime.ts';
export interface CreateRentalExtensionDecideRequest {
  approve: boolean;
}

export function CreateRentalExtensionDecideRequestFromJSON(json: any): CreateRentalExtensionDecideRequest {
  return CreateRentalExtensionDecideRequestFromJSONTyped(json, false);
}

export function CreateRentalExtensionDecideRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalExtensionDecideRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'approve': json['approve'],
  };
}

export function CreateRentalExtensionDecideRequestToJSON(value?: CreateRentalExtensionDecideRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'approve': value.approve,
  };
}

