import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionAcceptResponseData {
  tableIndex: number;
}

export function CreateWorldConventionAcceptResponseDataFromJSON(json: any): CreateWorldConventionAcceptResponseData {
  return CreateWorldConventionAcceptResponseDataFromJSONTyped(json, false);
}

export function CreateWorldConventionAcceptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionAcceptResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tableIndex': json['tableIndex'],
  };
}

export function CreateWorldConventionAcceptResponseDataToJSON(value?: CreateWorldConventionAcceptResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tableIndex': value.tableIndex,
  };
}

