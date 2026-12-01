export enum CreateMeTemplateRenderResponseTokensUsedItem {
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

export function CreateMeTemplateRenderResponseTokensUsedItemFromJSON(json: any): CreateMeTemplateRenderResponseTokensUsedItem {
  return CreateMeTemplateRenderResponseTokensUsedItemFromJSONTyped(json, false);
}

export function CreateMeTemplateRenderResponseTokensUsedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateRenderResponseTokensUsedItem {
  return json as CreateMeTemplateRenderResponseTokensUsedItem;
}

export function CreateMeTemplateRenderResponseTokensUsedItemToJSON(value?: CreateMeTemplateRenderResponseTokensUsedItem | null): any {
  return value as any;
}

