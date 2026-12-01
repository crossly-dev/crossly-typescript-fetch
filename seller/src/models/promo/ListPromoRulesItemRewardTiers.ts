import { exists, mapValues } from '../../runtime.ts';
export interface ListPromoRulesItemRewardTiers {
  minItems: number;
  pctBps: number;
}

export function ListPromoRulesItemRewardTiersFromJSON(json: any): ListPromoRulesItemRewardTiers {
  return ListPromoRulesItemRewardTiersFromJSONTyped(json, false);
}

export function ListPromoRulesItemRewardTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPromoRulesItemRewardTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minItems': json['minItems'],
    'pctBps': json['pctBps'],
  };
}

export function ListPromoRulesItemRewardTiersToJSON(value?: ListPromoRulesItemRewardTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minItems': value.minItems,
    'pctBps': value.pctBps,
  };
}

