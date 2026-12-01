import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerLockonConfirmResponseHudAction {
  kind: CreateBuyerLockonConfirmResponseHudActionKindEnum;
  label: string;
  /**
   * Where a pinch goes. Null for `save` and `confirm`, which navigate nowhere.
   */
  url?: string | null;
}

export enum CreateBuyerLockonConfirmResponseHudActionKindEnum {
  None = 'none',
  Save = 'save',
  BuyCrossly = 'buy_crossly',
  BuyOffsite = 'buy_offsite',
  Confirm = 'confirm'
}

export function CreateBuyerLockonConfirmResponseHudActionFromJSON(json: any): CreateBuyerLockonConfirmResponseHudAction {
  return CreateBuyerLockonConfirmResponseHudActionFromJSONTyped(json, false);
}

export function CreateBuyerLockonConfirmResponseHudActionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonConfirmResponseHudAction {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'label': json['label'],
    'url': !exists(json, 'url') ? undefined : json['url'],
  };
}

export function CreateBuyerLockonConfirmResponseHudActionToJSON(value?: CreateBuyerLockonConfirmResponseHudAction | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'label': value.label,
    'url': value.url,
  };
}

