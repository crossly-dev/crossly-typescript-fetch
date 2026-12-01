import { exists, mapValues } from '../../runtime.ts';
export interface GetFundingControlResponseDataPool {
  live: boolean;
  reason?: GetFundingControlResponseDataPoolReasonEnum;
  allowedUses?: Array<string> | null;
}

export enum GetFundingControlResponseDataPoolReasonEnum {
  Mint = 'no_mint',
  Pool = 'no_pool',
  Price = 'no_price',
  Capacity = 'no_capacity'
}

export function GetFundingControlResponseDataPoolFromJSON(json: any): GetFundingControlResponseDataPool {
  return GetFundingControlResponseDataPoolFromJSONTyped(json, false);
}

export function GetFundingControlResponseDataPoolFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingControlResponseDataPool {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'live': json['live'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'allowedUses': !exists(json, 'allowedUses') ? undefined : json['allowedUses'],
  };
}

export function GetFundingControlResponseDataPoolToJSON(value?: GetFundingControlResponseDataPool | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'live': value.live,
    'reason': value.reason,
    'allowedUses': value.allowedUses,
  };
}

