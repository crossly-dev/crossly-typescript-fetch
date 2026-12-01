export enum CreateListingWordRuleResponseDataFieldsItem {
  Brand = 'brand',
  Description = 'description',
  Tags = 'tags',
  Title = 'title'
}

export function CreateListingWordRuleResponseDataFieldsItemFromJSON(json: any): CreateListingWordRuleResponseDataFieldsItem {
  return CreateListingWordRuleResponseDataFieldsItemFromJSONTyped(json, false);
}

export function CreateListingWordRuleResponseDataFieldsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingWordRuleResponseDataFieldsItem {
  return json as CreateListingWordRuleResponseDataFieldsItem;
}

export function CreateListingWordRuleResponseDataFieldsItemToJSON(value?: CreateListingWordRuleResponseDataFieldsItem | null): any {
  return value as any;
}

