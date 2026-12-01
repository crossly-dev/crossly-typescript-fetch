export enum CreateInventoryLabelPrintRequestFieldsItem {
  Location = 'location',
  Sku = 'sku',
  Size = 'size',
  Title = 'title',
  Price = 'price'
}

export function CreateInventoryLabelPrintRequestFieldsItemFromJSON(json: any): CreateInventoryLabelPrintRequestFieldsItem {
  return CreateInventoryLabelPrintRequestFieldsItemFromJSONTyped(json, false);
}

export function CreateInventoryLabelPrintRequestFieldsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryLabelPrintRequestFieldsItem {
  return json as CreateInventoryLabelPrintRequestFieldsItem;
}

export function CreateInventoryLabelPrintRequestFieldsItemToJSON(value?: CreateInventoryLabelPrintRequestFieldsItem | null): any {
  return value as any;
}

