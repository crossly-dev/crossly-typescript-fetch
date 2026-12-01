import { exists, mapValues } from '../../runtime.ts';
export interface CreateApprovalDecideResponseDataOneOf1Reprice {
  platform?: string | null;
  strategy: string;
  reason: string;
  oldPriceCents?: number | null;
  newPriceCents?: number | null;
  floorCents?: number | null;
  ruleId?: string | null;
}

export function CreateApprovalDecideResponseDataOneOf1RepriceFromJSON(json: any): CreateApprovalDecideResponseDataOneOf1Reprice {
  return CreateApprovalDecideResponseDataOneOf1RepriceFromJSONTyped(json, false);
}

export function CreateApprovalDecideResponseDataOneOf1RepriceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateApprovalDecideResponseDataOneOf1Reprice {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'strategy': json['strategy'],
    'reason': json['reason'],
    'oldPriceCents': !exists(json, 'oldPriceCents') ? undefined : json['oldPriceCents'],
    'newPriceCents': !exists(json, 'newPriceCents') ? undefined : json['newPriceCents'],
    'floorCents': !exists(json, 'floorCents') ? undefined : json['floorCents'],
    'ruleId': !exists(json, 'ruleId') ? undefined : json['ruleId'],
  };
}

export function CreateApprovalDecideResponseDataOneOf1RepriceToJSON(value?: CreateApprovalDecideResponseDataOneOf1Reprice | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'strategy': value.strategy,
    'reason': value.reason,
    'oldPriceCents': value.oldPriceCents,
    'newPriceCents': value.newPriceCents,
    'floorCents': value.floorCents,
    'ruleId': value.ruleId,
  };
}

