import { exists, mapValues } from '../../runtime.ts';
export interface CreateGroupBuyCloseResponseData {
  outcome: CreateGroupBuyCloseResponseDataOutcomeEnum;
}

export enum CreateGroupBuyCloseResponseDataOutcomeEnum {
  Cancelled = 'cancelled',
  Released = 'released',
  Settled = 'settled',
  Extended = 'extended'
}

export function CreateGroupBuyCloseResponseDataFromJSON(json: any): CreateGroupBuyCloseResponseData {
  return CreateGroupBuyCloseResponseDataFromJSONTyped(json, false);
}

export function CreateGroupBuyCloseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyCloseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'outcome': json['outcome'],
  };
}

export function CreateGroupBuyCloseResponseDataToJSON(value?: CreateGroupBuyCloseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'outcome': value.outcome,
  };
}

