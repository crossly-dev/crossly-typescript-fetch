import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleRequestDecideResponseData {
  status: string;
  grantId?: string | null;
}

export function CreateWholesaleRequestDecideResponseDataFromJSON(json: any): CreateWholesaleRequestDecideResponseData {
  return CreateWholesaleRequestDecideResponseDataFromJSONTyped(json, false);
}

export function CreateWholesaleRequestDecideResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleRequestDecideResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'grantId': !exists(json, 'grantId') ? undefined : json['grantId'],
  };
}

export function CreateWholesaleRequestDecideResponseDataToJSON(value?: CreateWholesaleRequestDecideResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'grantId': value.grantId,
  };
}

