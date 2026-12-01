import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldHallLoanResponseDataEligible {
  vaultItemId: string;
  skuId: string;
  name: string;
  imageUrl?: string | null;
  grade?: string | null;
}

export function GetWorldHallLoanResponseDataEligibleFromJSON(json: any): GetWorldHallLoanResponseDataEligible {
  return GetWorldHallLoanResponseDataEligibleFromJSONTyped(json, false);
}

export function GetWorldHallLoanResponseDataEligibleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHallLoanResponseDataEligible {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'skuId': json['skuId'],
    'name': json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'grade': !exists(json, 'grade') ? undefined : json['grade'],
  };
}

export function GetWorldHallLoanResponseDataEligibleToJSON(value?: GetWorldHallLoanResponseDataEligible | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'skuId': value.skuId,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'grade': value.grade,
  };
}

