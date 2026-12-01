import { exists, mapValues } from '../../runtime.ts';
export interface DeleteCosmPegResponseData {
  disabled: boolean;
}

export function DeleteCosmPegResponseDataFromJSON(json: any): DeleteCosmPegResponseData {
  return DeleteCosmPegResponseDataFromJSONTyped(json, false);
}

export function DeleteCosmPegResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCosmPegResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'disabled': json['disabled'],
  };
}

export function DeleteCosmPegResponseDataToJSON(value?: DeleteCosmPegResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'disabled': value.disabled,
  };
}

