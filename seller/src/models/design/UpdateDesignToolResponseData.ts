import { exists, mapValues } from '../../runtime.ts';
export interface UpdateDesignToolResponseData {
  accountLabel: string;
}

export function UpdateDesignToolResponseDataFromJSON(json: any): UpdateDesignToolResponseData {
  return UpdateDesignToolResponseDataFromJSONTyped(json, false);
}

export function UpdateDesignToolResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDesignToolResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accountLabel': json['accountLabel'],
  };
}

export function UpdateDesignToolResponseDataToJSON(value?: UpdateDesignToolResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accountLabel': value.accountLabel,
  };
}

