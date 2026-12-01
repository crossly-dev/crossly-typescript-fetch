export enum CreateOfferRuleResponseDataConfigExclusionsConditionsItem {
  New = 'new',
  Good = 'good',
  LikeNew = 'like_new',
  Fair = 'fair',
  Poor = 'poor',
  Refurbished = 'refurbished'
}

export function CreateOfferRuleResponseDataConfigExclusionsConditionsItemFromJSON(json: any): CreateOfferRuleResponseDataConfigExclusionsConditionsItem {
  return CreateOfferRuleResponseDataConfigExclusionsConditionsItemFromJSONTyped(json, false);
}

export function CreateOfferRuleResponseDataConfigExclusionsConditionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleResponseDataConfigExclusionsConditionsItem {
  return json as CreateOfferRuleResponseDataConfigExclusionsConditionsItem;
}

export function CreateOfferRuleResponseDataConfigExclusionsConditionsItemToJSON(value?: CreateOfferRuleResponseDataConfigExclusionsConditionsItem | null): any {
  return value as any;
}

