export enum CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItem {
  Active = 'active',
  Draft = 'draft',
  Archived = 'archived',
  SoldOut = 'sold_out',
  Delisted = 'delisted'
}

export function CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItemFromJSON(json: any): CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItem {
  return CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItemFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItem {
  return json as CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItem;
}

export function CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItemToJSON(value?: CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItem | null): any {
  return value as any;
}

