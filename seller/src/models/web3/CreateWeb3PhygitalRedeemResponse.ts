import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3PhygitalRedeemResponse {
  redemptionId: string;
}

export function CreateWeb3PhygitalRedeemResponseFromJSON(json: any): CreateWeb3PhygitalRedeemResponse {
  return CreateWeb3PhygitalRedeemResponseFromJSONTyped(json, false);
}

export function CreateWeb3PhygitalRedeemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3PhygitalRedeemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'redemptionId': json['redemptionId'],
  };
}

export function CreateWeb3PhygitalRedeemResponseToJSON(value?: CreateWeb3PhygitalRedeemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'redemptionId': value.redemptionId,
  };
}

