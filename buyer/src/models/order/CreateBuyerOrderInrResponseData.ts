import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerOrderInrResponseData {
  ok: boolean;
  caseId?: string | null;
}

export function CreateBuyerOrderInrResponseDataFromJSON(json: any): CreateBuyerOrderInrResponseData {
  return CreateBuyerOrderInrResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerOrderInrResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderInrResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'caseId': !exists(json, 'caseId') ? undefined : json['caseId'],
  };
}

export function CreateBuyerOrderInrResponseDataToJSON(value?: CreateBuyerOrderInrResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'caseId': value.caseId,
  };
}

