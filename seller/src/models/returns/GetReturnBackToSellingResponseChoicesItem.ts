export enum GetReturnBackToSellingResponseChoicesItem {
  Condition = 'condition',
  Relist = 'relist',
  Wholesale = 'wholesale',
  Grade = 'grade',
  Rent = 'rent'
}

export function GetReturnBackToSellingResponseChoicesItemFromJSON(json: any): GetReturnBackToSellingResponseChoicesItem {
  return GetReturnBackToSellingResponseChoicesItemFromJSONTyped(json, false);
}

export function GetReturnBackToSellingResponseChoicesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReturnBackToSellingResponseChoicesItem {
  return json as GetReturnBackToSellingResponseChoicesItem;
}

export function GetReturnBackToSellingResponseChoicesItemToJSON(value?: GetReturnBackToSellingResponseChoicesItem | null): any {
  return value as any;
}

