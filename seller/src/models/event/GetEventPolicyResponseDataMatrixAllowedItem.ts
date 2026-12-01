export enum GetEventPolicyResponseDataMatrixAllowedItem {
  Record = 'record',
  Ignore = 'ignore',
  Notify = 'notify',
  Review = 'review',
  MarkEnded = 'mark_ended',
  Import = 'import',
  RecordAndDelist = 'record_and_delist',
  ImportAndRecord = 'import_and_record',
  MarkEndedAndDelist = 'mark_ended_and_delist',
  Apply = 'apply',
  ApplyAndRestock = 'apply_and_restock'
}

export function GetEventPolicyResponseDataMatrixAllowedItemFromJSON(json: any): GetEventPolicyResponseDataMatrixAllowedItem {
  return GetEventPolicyResponseDataMatrixAllowedItemFromJSONTyped(json, false);
}

export function GetEventPolicyResponseDataMatrixAllowedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEventPolicyResponseDataMatrixAllowedItem {
  return json as GetEventPolicyResponseDataMatrixAllowedItem;
}

export function GetEventPolicyResponseDataMatrixAllowedItemToJSON(value?: GetEventPolicyResponseDataMatrixAllowedItem | null): any {
  return value as any;
}

