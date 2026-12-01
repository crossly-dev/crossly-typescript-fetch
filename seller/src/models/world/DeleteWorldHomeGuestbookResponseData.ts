import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorldHomeGuestbookResponseData {
  hidden: boolean;
}

export function DeleteWorldHomeGuestbookResponseDataFromJSON(json: any): DeleteWorldHomeGuestbookResponseData {
  return DeleteWorldHomeGuestbookResponseDataFromJSONTyped(json, false);
}

export function DeleteWorldHomeGuestbookResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldHomeGuestbookResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'hidden': json['hidden'],
  };
}

export function DeleteWorldHomeGuestbookResponseDataToJSON(value?: DeleteWorldHomeGuestbookResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'hidden': value.hidden,
  };
}

