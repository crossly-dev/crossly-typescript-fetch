export enum CreateMeTemplateRenderResponseMissingTokensItem {
  Date = 'date',
  Brand = 'brand',
  Category = 'category',
  Month = 'month',
  Sku = 'sku',
  Condition = 'condition',
  Size = 'size',
  Material = 'material',
  Style = 'style',
  Color = 'color',
  Price = 'price',
  Year = 'year',
  Model = 'model',
  ItemName = 'item_name'
}

export function CreateMeTemplateRenderResponseMissingTokensItemFromJSON(json: any): CreateMeTemplateRenderResponseMissingTokensItem {
  return CreateMeTemplateRenderResponseMissingTokensItemFromJSONTyped(json, false);
}

export function CreateMeTemplateRenderResponseMissingTokensItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateRenderResponseMissingTokensItem {
  return json as CreateMeTemplateRenderResponseMissingTokensItem;
}

export function CreateMeTemplateRenderResponseMissingTokensItemToJSON(value?: CreateMeTemplateRenderResponseMissingTokensItem | null): any {
  return value as any;
}

