import { exists, mapValues } from '../../runtime.ts';
export interface DeleteDeviceResponseData {
  id: string;
  unpaired: boolean;
}

export function DeleteDeviceResponseDataFromJSON(json: any): DeleteDeviceResponseData {
  return DeleteDeviceResponseDataFromJSONTyped(json, false);
}

export function DeleteDeviceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteDeviceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'unpaired': json['unpaired'],
  };
}

export function DeleteDeviceResponseDataToJSON(value?: DeleteDeviceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'unpaired': value.unpaired,
  };
}

