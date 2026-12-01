import { exists, mapValues } from '../../runtime.ts';
export interface CreatePayoutConnectOnboardRequest {
  country?: string;
}

export function CreatePayoutConnectOnboardRequestFromJSON(json: any): CreatePayoutConnectOnboardRequest {
  return CreatePayoutConnectOnboardRequestFromJSONTyped(json, false);
}

export function CreatePayoutConnectOnboardRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutConnectOnboardRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'country': !exists(json, 'country') ? undefined : json['country'],
  };
}

export function CreatePayoutConnectOnboardRequestToJSON(value?: CreatePayoutConnectOnboardRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'country': value.country,
  };
}

