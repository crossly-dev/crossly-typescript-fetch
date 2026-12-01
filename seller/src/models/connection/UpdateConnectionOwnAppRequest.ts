import { exists, mapValues } from '../../runtime.ts';
export interface UpdateConnectionOwnAppRequest {
  clientId: string;
  clientSecret?: string;
  params?: { [key: string]: string; };
  secretParams?: { [key: string]: string; };
}

export function UpdateConnectionOwnAppRequestFromJSON(json: any): UpdateConnectionOwnAppRequest {
  return UpdateConnectionOwnAppRequestFromJSONTyped(json, false);
}

export function UpdateConnectionOwnAppRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateConnectionOwnAppRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'clientId': json['clientId'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'params': !exists(json, 'params') ? undefined : json['params'],
    'secretParams': !exists(json, 'secretParams') ? undefined : json['secretParams'],
  };
}

export function UpdateConnectionOwnAppRequestToJSON(value?: UpdateConnectionOwnAppRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'clientId': value.clientId,
    'clientSecret': value.clientSecret,
    'params': value.params,
    'secretParams': value.secretParams,
  };
}

