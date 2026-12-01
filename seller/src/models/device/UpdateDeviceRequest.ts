import { exists, mapValues } from '../../runtime.ts';
export interface UpdateDeviceRequest {
  name: string;
}

export function UpdateDeviceRequestFromJSON(json: any): UpdateDeviceRequest {
  return UpdateDeviceRequestFromJSONTyped(json, false);
}

export function UpdateDeviceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeviceRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
  };
}

export function UpdateDeviceRequestToJSON(value?: UpdateDeviceRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
  };
}

