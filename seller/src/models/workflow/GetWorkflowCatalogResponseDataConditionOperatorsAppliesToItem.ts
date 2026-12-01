export enum GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItem {
  String = 'string',
  Number = 'number',
  Boolean = 'boolean',
  Array = 'array',
  Any = 'any',
  Datetime = 'datetime'
}

export function GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItemFromJSON(json: any): GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItem {
  return GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItemFromJSONTyped(json, false);
}

export function GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItem {
  return json as GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItem;
}

export function GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItemToJSON(value?: GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItem | null): any {
  return value as any;
}

