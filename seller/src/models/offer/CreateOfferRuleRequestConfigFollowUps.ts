import { exists, mapValues } from '../../runtime.ts';
export interface CreateOfferRuleRequestConfigFollowUps {
  afterHours: number;
  extraPercent: number;
}

export function CreateOfferRuleRequestConfigFollowUpsFromJSON(json: any): CreateOfferRuleRequestConfigFollowUps {
  return CreateOfferRuleRequestConfigFollowUpsFromJSONTyped(json, false);
}

export function CreateOfferRuleRequestConfigFollowUpsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleRequestConfigFollowUps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'afterHours': json['afterHours'],
    'extraPercent': json['extraPercent'],
  };
}

export function CreateOfferRuleRequestConfigFollowUpsToJSON(value?: CreateOfferRuleRequestConfigFollowUps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'afterHours': value.afterHours,
    'extraPercent': value.extraPercent,
  };
}

