export enum DeleteListingWordRuleResponseDataRuleFieldsItem {
  Brand = 'brand',
  Description = 'description',
  Tags = 'tags',
  Title = 'title'
}

export function DeleteListingWordRuleResponseDataRuleFieldsItemFromJSON(json: any): DeleteListingWordRuleResponseDataRuleFieldsItem {
  return DeleteListingWordRuleResponseDataRuleFieldsItemFromJSONTyped(json, false);
}

export function DeleteListingWordRuleResponseDataRuleFieldsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteListingWordRuleResponseDataRuleFieldsItem {
  return json as DeleteListingWordRuleResponseDataRuleFieldsItem;
}

export function DeleteListingWordRuleResponseDataRuleFieldsItemToJSON(value?: DeleteListingWordRuleResponseDataRuleFieldsItem | null): any {
  return value as any;
}

