import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorldBlockResponseData {
  unblocked: boolean;
}

export function DeleteWorldBlockResponseDataFromJSON(json: any): DeleteWorldBlockResponseData {
  return DeleteWorldBlockResponseDataFromJSONTyped(json, false);
}

export function DeleteWorldBlockResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldBlockResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unblocked': json['unblocked'],
  };
}

export function DeleteWorldBlockResponseDataToJSON(value?: DeleteWorldBlockResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unblocked': value.unblocked,
  };
}

