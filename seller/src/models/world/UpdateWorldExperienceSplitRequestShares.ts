import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceSplitRequestShares {
  userId: string;
  bps: number;
}

export function UpdateWorldExperienceSplitRequestSharesFromJSON(json: any): UpdateWorldExperienceSplitRequestShares {
  return UpdateWorldExperienceSplitRequestSharesFromJSONTyped(json, false);
}

export function UpdateWorldExperienceSplitRequestSharesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceSplitRequestShares {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'bps': json['bps'],
  };
}

export function UpdateWorldExperienceSplitRequestSharesToJSON(value?: UpdateWorldExperienceSplitRequestShares | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'bps': value.bps,
  };
}

