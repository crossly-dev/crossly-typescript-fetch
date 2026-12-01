import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketJointByIdResponseMe {
  rights: string;
  termsCurrent: boolean;
  canTrade: boolean;
  canManage: boolean;
}

export function GetVaultMarketJointByIdResponseMeFromJSON(json: any): GetVaultMarketJointByIdResponseMe {
  return GetVaultMarketJointByIdResponseMeFromJSONTyped(json, false);
}

export function GetVaultMarketJointByIdResponseMeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointByIdResponseMe {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rights': json['rights'],
    'termsCurrent': json['termsCurrent'],
    'canTrade': json['canTrade'],
    'canManage': json['canManage'],
  };
}

export function GetVaultMarketJointByIdResponseMeToJSON(value?: GetVaultMarketJointByIdResponseMe | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rights': value.rights,
    'termsCurrent': value.termsCurrent,
    'canTrade': value.canTrade,
    'canManage': value.canManage,
  };
}

