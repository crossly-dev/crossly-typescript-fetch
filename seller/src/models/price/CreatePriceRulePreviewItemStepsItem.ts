import { exists, mapValues } from '../../runtime.ts';
export interface CreatePriceRulePreviewItemStepsItem {
  kind: string;
  primaryPlatform?: string;
  primaryNet?: number;
  value: number;
  from?: string;
  to?: string;
  rate?: number;
  bufferPercent?: number;
  percent?: number;
  amount?: number;
  mode?: CreatePriceRulePreviewItemStepsItemModeEnum;
  floor?: number;
  ceiling?: number;
}

export enum CreatePriceRulePreviewItemStepsItemModeEnum {
  None = 'none',
  _99 = '99',
  _95 = '95',
  Whole = 'whole'
}

export function CreatePriceRulePreviewItemStepsItemFromJSON(json: any): CreatePriceRulePreviewItemStepsItem {
  return CreatePriceRulePreviewItemStepsItemFromJSONTyped(json, false);
}

export function CreatePriceRulePreviewItemStepsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePriceRulePreviewItemStepsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'primaryPlatform': !exists(json, 'primaryPlatform') ? undefined : json['primaryPlatform'],
    'primaryNet': !exists(json, 'primaryNet') ? undefined : json['primaryNet'],
    'value': json['value'],
    'from': !exists(json, 'from') ? undefined : json['from'],
    'to': !exists(json, 'to') ? undefined : json['to'],
    'rate': !exists(json, 'rate') ? undefined : json['rate'],
    'bufferPercent': !exists(json, 'bufferPercent') ? undefined : json['bufferPercent'],
    'percent': !exists(json, 'percent') ? undefined : json['percent'],
    'amount': !exists(json, 'amount') ? undefined : json['amount'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'floor': !exists(json, 'floor') ? undefined : json['floor'],
    'ceiling': !exists(json, 'ceiling') ? undefined : json['ceiling'],
  };
}

export function CreatePriceRulePreviewItemStepsItemToJSON(value?: CreatePriceRulePreviewItemStepsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'primaryPlatform': value.primaryPlatform,
    'primaryNet': value.primaryNet,
    'value': value.value,
    'from': value.from,
    'to': value.to,
    'rate': value.rate,
    'bufferPercent': value.bufferPercent,
    'percent': value.percent,
    'amount': value.amount,
    'mode': value.mode,
    'floor': value.floor,
    'ceiling': value.ceiling,
  };
}

