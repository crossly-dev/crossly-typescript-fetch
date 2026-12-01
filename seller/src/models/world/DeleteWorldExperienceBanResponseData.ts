import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorldExperienceBanResponseData {
  lifted: boolean;
}

export function DeleteWorldExperienceBanResponseDataFromJSON(json: any): DeleteWorldExperienceBanResponseData {
  return DeleteWorldExperienceBanResponseDataFromJSONTyped(json, false);
}

export function DeleteWorldExperienceBanResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceBanResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lifted': json['lifted'],
  };
}

export function DeleteWorldExperienceBanResponseDataToJSON(value?: DeleteWorldExperienceBanResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lifted': value.lifted,
  };
}

