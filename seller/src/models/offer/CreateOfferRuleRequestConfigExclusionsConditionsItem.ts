export enum CreateOfferRuleRequestConfigExclusionsConditionsItem {
  New = 'new',
  Good = 'good',
  LikeNew = 'like_new',
  Fair = 'fair',
  Poor = 'poor',
  Refurbished = 'refurbished'
}

export function CreateOfferRuleRequestConfigExclusionsConditionsItemFromJSON(json: any): CreateOfferRuleRequestConfigExclusionsConditionsItem {
  return CreateOfferRuleRequestConfigExclusionsConditionsItemFromJSONTyped(json, false);
}

export function CreateOfferRuleRequestConfigExclusionsConditionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleRequestConfigExclusionsConditionsItem {
  return json as CreateOfferRuleRequestConfigExclusionsConditionsItem;
}

export function CreateOfferRuleRequestConfigExclusionsConditionsItemToJSON(value?: CreateOfferRuleRequestConfigExclusionsConditionsItem | null): any {
  return value as any;
}

