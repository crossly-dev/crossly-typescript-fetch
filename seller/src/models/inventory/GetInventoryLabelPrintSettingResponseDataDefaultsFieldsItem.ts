export enum GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItem {
  Location = 'location',
  Sku = 'sku',
  Size = 'size',
  Title = 'title',
  Price = 'price'
}

export function GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItemFromJSON(json: any): GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItem {
  return GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItemFromJSONTyped(json, false);
}

export function GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItem {
  return json as GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItem;
}

export function GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItemToJSON(value?: GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItem | null): any {
  return value as any;
}

