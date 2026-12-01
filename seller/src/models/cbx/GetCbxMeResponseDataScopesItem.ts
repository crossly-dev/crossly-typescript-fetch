export enum GetCbxMeResponseDataScopesItem {
  Read = 'read',
  Spend = 'spend',
  Campaign = 'campaign',
  Accrue = 'accrue',
  Treasury = 'treasury'
}

export function GetCbxMeResponseDataScopesItemFromJSON(json: any): GetCbxMeResponseDataScopesItem {
  return GetCbxMeResponseDataScopesItemFromJSONTyped(json, false);
}

export function GetCbxMeResponseDataScopesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxMeResponseDataScopesItem {
  return json as GetCbxMeResponseDataScopesItem;
}

export function GetCbxMeResponseDataScopesItemToJSON(value?: GetCbxMeResponseDataScopesItem | null): any {
  return value as any;
}

