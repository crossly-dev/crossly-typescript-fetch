import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleGroupMemberResponseData {
  buyerUserId: string;
}

export function CreateWholesaleGroupMemberResponseDataFromJSON(json: any): CreateWholesaleGroupMemberResponseData {
  return CreateWholesaleGroupMemberResponseDataFromJSONTyped(json, false);
}

export function CreateWholesaleGroupMemberResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleGroupMemberResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyerUserId': json['buyerUserId'],
  };
}

export function CreateWholesaleGroupMemberResponseDataToJSON(value?: CreateWholesaleGroupMemberResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buyerUserId': value.buyerUserId,
  };
}

